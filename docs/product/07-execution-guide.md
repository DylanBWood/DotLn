# Execution guide — for any model session working in this repo

You may be Claude (any tier), Codex, or something newer. The repo, not your
transcript, is the shared memory. This guide is the operating contract.

## Read order for a cold start

The whole `CLAUDE.md` / `AGENTS.md` instruction file is the locked floor and
marked compiler residue. Its role dispatch loads one generated skill by name.
`@skills` is `.claude/skills` for the observed Claude profile and `.agents/skills`
for Codex. Run canonical `resume status --json` to resolve each selector below;
no skill carries phase state or grants authority.

| Role                                                 | Required skill                         | All directed inputs, including later procedure                                                                                                                                                                                                 |
| ---------------------------------------------------- | -------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Executor / repair (`next`, `fix`, `status`, `times`) | `@skills/dotln-executor/SKILL.md`      | For `next`/`fix`: §Goal-aligned decisions; selected work order and cited sections; relevant source, tests and current authored outputs; `package.json`; named failure report for repair. `status`/`times` only report their read-only command. |
| Verifier (`verify`)                                  | `@skills/dotln-verifier/SKILL.md`      | §Goal-aligned decisions; selected order and cited sections; subject source, tests and current outputs; `package.json`; prior verification reports needed for the findings                                                                      |
| Reviewer (`final review`)                            | `@skills/dotln-reviewer/SKILL.md`      | §Goal-aligned decisions; selected order and cited sections; complete subject and numbered verification sequence; `package.json`; 08 §PRs and commits; current review/PR/release-note outputs                                                   |
| Release close                                        | `@skills/dotln-release-close/SKILL.md` | §Goal-aligned decisions; selected order and cited sections; canonical final review, PR body and release notes                                                                                                                                  |
| Planner                                              | `@skills/dotln-planner/SKILL.md`       | §Goal-aligned decisions; sequence file; this guide's planning section, and its ideation section for an `ideation:` entry; addressed candidates and source lookups                                                                                                                   |
| Router (`drive: WO-NNN`)                             | `@skills/dotln-router/SKILL.md`        | Canonical status through `node scripts/drive.mjs status WO-NNN` and, after a stop, the drive's own account through `node scripts/drive.mjs why WO-NNN`: no order, diff, report or worker transcript |
| Refuter                                              | `@skills/dotln-refuter/SKILL.md`       | §Goal-aligned decisions supplies purpose; the canonical prompt from `npm run plan -- refute --direct` is the sole subject evidence. No map, ledger or prior receipt is a subject preread.                                                      |

The generated `Read:` and `Read[role]:` directives are binding throughout the
procedure, not just before its first effect. Resolve `@work-order`, `@citations`,
`@subject-files`, `@failure-report`, `@verification-reports` and `@final-review`
from the task and canonical artifact paths. An inapplicable conditional input
is empty; an unresolved required input is reported, never silently omitted.
Read source and existing tests before architecture changes and review current
output bytes before completing. Any newly discovered required source expands
the declared scope and its accounting. The ledger/intake remain scoped lookups.

`node scripts/harness-context.mjs --check` measures the installed floor plus each
role skill against the highest reachable local release tag (`vX.Y.Z`) and each
role's budget, and reports each role's bytes and delta beside its ceiling. The
last acceptance comparison uses the first committed snapshot on the current
branch's first-parent history containing that role's latest global acceptance
(date, then record order); its source and measured bytes are recorded, and
missing history or files produce an unavailable delta with a cause.
`--check` refuses any unresolved `Read:`, never a budget advisory; no flag
prints the measurement alone, and `npm run meta` includes the same per-role
rows in its drift signal. Required task-document reads remain scoped by the
directives above; editing a product document does not alter the cold-start
comparison or require a new evidence edition. Every skill carries the full
refusals paragraph, because fresh Claude Explore and Copilot task workers start
without the floor in their initial context.

This guide is the operating contract for every model session. Harness-specific
observations (version, model and effort readback, host permission modes) live
in `docs/AI-HARNESS-SECURITY.md` and the playbook. The guide enters a role's
directed reads only through §Goal-aligned decisions and the sections an order
cites; the operator's own procedures are in the
[operator reference](operator-reference.md).

## Goal-aligned decisions

The Contributor's purpose comes from [the vision](00-vision.md): DotLn is a
local-first, model-agnostic compiler/runtime for human judgment. This personal
implementation aims to improve operator flow by moving recurring supervision,
coordination, recovery and verification into dependable machinery, while
preserving correctness, authority, evidence, privacy and recoverability.

The current outcome is the one this root's owner has recorded. In core it is
the _Focus_ of `docs/planning/sequence.md`: one instance on the operator's
managed work machine, shared by a small team, and what it must do there. The
table _Where the focus stands_ below it says what an instance has today and
what is missing. An order is on the path
when it moves that outcome or removes a stop that an instance, the operator
or every order meets. The
[critical-path plan of 2026-09-08](../planning/critical-path-2026-09-08.md)
is the record of the path before it.

<!-- dotln-goal-rules:start -->

The [sequence](../planning/sequence.md) and selected work order determine
current placement and authority. The mission is the outcome; the critical path
is the dependency route to the next outcome. Useful prerequisite or
risk-reduction work must name the blocked outcome it enables. Process activity,
receipt volume and agent utilization are not progress by themselves. Goal
alignment grants no authority to reorder or expand work. In all phases, the Goal
Alignment and Process Cost procedure lives in the generated role skills
[WO-043, 2026-09-11].

Accuracy takes priority over agreement in every phase. The already-equipped
Correctness over Sycophancy rule applies to operator suggestions and the agent's
own premises equally: challenge unsupported claims, distinguish observation
from inference, state material uncertainty, and correct mistakes when evidence
changes. A confident request or an earlier decision is not proof of correctness.
Record material disagreement and its evidence in the same decision or phase
receipt; do not manufacture dissent or seek approval for ordinary judgment.

| Lens                                  | Decision question                                                                                         |
| ------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| Policy resistance / fixes that fail   | Will local goals or guards undo one another?                                                              |
| Tragedy of the commons                | Does the solution consume shared compute, context or operator attention without accounting for the total? |
| Drift to low performance              | Does it improve an explicit outcome standard rather than normalize a worse baseline?                      |
| Escalation                            | Will additional process provoke more process or workarounds?                                              |
| Success to the successful             | Are credible alternatives excluded merely because the current mechanism already has investment?           |
| Shifting the burden to the intervenor | Does the solution remove recurring operator rescue or depend on it?                                       |
| Rule beating                          | Can the evidence pass without the intended behavior occurring?                                            |
| Seeking the wrong goal                | Does it advance operator flow and the selected product outcome rather than a proxy?                       |

Naive Interventionism adds the existing system's useful functions, affected
consumers, second-order harm, reversibility and smallest useful probe. NoOp
records what happens if nothing changes, why action or inaction wins, and the
evidence that would reopen the choice. Scale detail to consequence: explain
applicable risks and briefly group immaterial lenses with a reason; do not
manufacture eight repetitive paragraphs for routine edits.

Record evidence of benefit and the risks of intervening in existing behavior;
verification and handoff compare observed outcomes with the promised benefit.
Required legal or release actions retain their existing authority; NoOp is a
considered alternative, not an ambient veto or permission to abandon authorized
work.

<!-- dotln-goal-rules:end -->

**Platform lens.** Five checks from the platforms lesson the operator
pointed at (Steve Yegge's 2011 account of the Amazon service mandate) apply
to any capability a plan or order lands
[[vision-into-use pass](../planning/vision-into-use-2026-09-17.md) §12,
2026-09-17; [the 2026-11-16 pass](../planning/passes/the-kit-stops-no-work-2026-11-16.md#what-a-stop-protects-and-where-it-belongs)]:

- It arrives as an interface something else consumes (a transport profile,
  a typed event, a projection, a handoff packet), never only as a script or
  a session.
- It is externalizable by construction: content-addressed inputs, declared
  contracts, no private setting as the source of a guarantee.
- This repository and the operator's own repository consume it before any
  export.
- Its result is usable by a stranger to the session, so a receipt that
  needs reverse-engineering is an accessibility failure.
- An owner who is not the author can reach it on a machine that is not
  core's. One product is not right for everyone, so a stop, a fixed figure
  or a rule that such an owner cannot change fails this check before it
  protects anything.

Where reach and protection pull apart in an instance, a protection stays
on only where it guards what cannot be undone, and it stays the owner's to
lower. That does not make every stop useless: which ones earn their place
is judged stop by stop, from what each protects. The planning refuter's
platform-first standard is unchanged.

<!-- dotln-goal-rules:start -->

Material choices and rationales go in existing phase evidence: per-order
`docs/evidence/WO-NNN/decisions.md` and cited product sections for work-order
decisions; planning dispositions/candidate records for planning choices; the
independent report or refutation receipt for its judgment; retained closeout
evidence for release decisions. The decisions index exposes per-order records.
Reuse and link a current rationale until its assumptions change; do not create
a parallel decision log or an extra approval ritual.

<!-- dotln-goal-rules:end -->

The shared supports carry these duties and their compiled identity in both
harnesses. They are instruction-level judgment, not proof that an agent applied
every lens or a causal detector. The meter's five quantitative trap signals are
separate. General Naive Interventionism, NoOp and adaptive Tinkerer mechanics
retain their candidate scope; this bounded Contributor policy does not claim
their generalized implementations. The [WO-043 receipt](../evidence/WO-043/ideation-commands-and-usage.md)
records this promotion and its limits.

## Operator resume phrases — how you get dispatched

The operator's entire instruction to you may be a single phrase of the form
`resume: <intent>`. That phrase **is** your dispatch. Do not ask for context and
do not ask which work order: the durable control state answers both, and the
operator is deliberately not repeating themselves.

With `features.plan-first` elected, an active order's `resume: next` first
produces a plan, persistent conversation and complete candidate diff in its
plan-first directory, which for a target order is the registration's to
place (§Where the control plane finds its documents). The executor drafts in owned scratch, records
`PlanProposed`, prints the paths and stops. It reads and answers every new
operator entry on return, paraphrases terminal replies with capture provenance,
and announces transformations before carrying text onto screened surfaces.
Only the operator's ordinary approval of the current proposal permits
`PlanApproved` and application. A changed proposal, conversation or base makes
that approval stale. Host notifications and agent reports are never operator
turns. The default off election retains direct execution; repairs retain their
finding-bounded workflow. A drive stops at the proposed plan until the executor
records approval, then may resume in a fresh phase session. See the
[operator workflow](../KIT.md#plan-first-mode) and
[decision](../evidence/WO-242/decisions.md#wo-242-d011).

`drive: WO-NNN` uses the checkout on `main` as its control plane. When no
worktree holds that branch, the primary checkout serves that role, including
while it holds a planning branch. The order's registered worktree supplies
its phase. The drive keeps its account and counters under the control root
of the checkout where it began. The primary checkout records the path and
the Git registration of a linked checkout that owns an account, so the
drive can follow a moved checkout.
[Checkout selection](../evidence/WO-294/decisions.md#wo-294-d003 "Core evidence")

If the linked checkout goes offline while Git still registers it, the
drive gives its path relative to the primary checkout so the operator can
restore it. Removing a checkout ends its registration, even if another
checkout later takes its path. The drive then looks for a surviving account in
the current control plane, then in the primary checkout. The same order
applies when an older kit left accounts in both places. If neither has an
account, `drive why` reports that and the next drive starts a new account
in the control plane.
[Drive account recovery](../evidence/WO-294/decisions.md#wo-294-d016 "Core evidence")

The drive carries the authority of the
lifecycle phrases it dispatches, including final-review publication and release
close after the operator merges. It grants no merge authority. The router reads
canonical status, launches a fresh pinned phase worker in the recorded order
worktree with exactly its lifecycle phrase, and reads status again when the worker
ends. When a drive stops for anything but the merge or a release, the router
also reads the drive's own account, `node scripts/drive.mjs why WO-NNN`, and
answers the operator from it: what ended the last attempt, which call the host
denied and who made it, what the kit's guard refused, whether the phase
recorded its completion, what the worktree holds and the next step. The
account is made of counts, fixed words and command shapes from the drive's
record ([decision](../evidence/WO-287/decisions.md#wo-287-d031--parts-d-and-e-as-built-what-a-denial-keeps-a-helpers-denial-apart-from-the-workers-the-lifted-wait-the-account-and-its-command-the-routers-reading-of-it-and-the-one-case-for-a-driven-workers-helper)).

The drive retains operation names only while it can determine their argument
positions. A new attempt records which shape format it used. The public account
shows placeholders for words from older formats that discarded the information
needed to identify an operation. [Repair decision](../evidence/WO-287/decisions.md#wo-287-d074--mask-arguments-once-their-positions-are-uncertain)

The router reads no order, diff, report or worker narrative and holds no writer.
The measured Claude host uses separate print sessions because in-process workers
did not load the target worktree's hooks. Its target workers explicitly dispatch
through the qualified launchpad command; target tool hooks do not supply a
prompt-time lifecycle dispatch. A registered target runs in its target
worktree and may write its paired launchpad records through the recorded grant.
The driver uses the router's native host; `node scripts/drive.mjs WO-NNN --host
claude` or `--host codex` selects it explicitly and re-entry keeps that selection,
with one admitted change: after a Codex close the host declined, `--host claude`
re-enters for release close only and the record names it as `hostChange`
([WO-247-D004](../evidence/WO-247/decisions.md#wo-247-d004--a-declined-close-stops-at-awaiting-close-one-host-change-is-admitted)).
Codex phases use fresh isolated CLI sessions and their generated role text.
Their tool environment places the launcher's Node directory first in PATH;
setting only the native process environment did not preserve that runtime
inside nested tool shells. Receipts report the launcher-selected version.
Claude driven attempts also use fresh print sessions without persistence: the
nested host comparison did not retain a resumable session after a successful
exit. An interrupted phase receives the same phrase and canonical briefing in
a fresh session. A Claude phase starts with the host's wait for background
work uncapped, since the host otherwise stops a print-mode run's background
agents ten minutes after its last turn and a worker awaits reviewers longer
than that; the phase's own time limit bounds the wait. A host's denial of a
call the phase worker made ends the phase and stops the drive; a denial of a
helper agent's call is recorded and the phase goes on. A Claude release-close
phase starts with a narrow rule allowing the close's one helper command in
its two exact spellings for the order being closed, since a host in its
automatic-review mode reviews each shell command itself and declined that
command after the kit's hook admitted it
([decision](../evidence/WO-287/decisions.md#wo-287-d048--the-drive-could-not-finish-a-release-close-on-a-host-in-automatic-review-the-hosts-review-declined-the-one-helper-command-the-kits-hook-had-admitted-a-claude-release-close-phase-now-starts-with-a-narrow-rule-for-that-command-and-a-live-run-before-and-after-shows-the-stop-and-the-close)). Codex
role and writer entry are explicit, while tool boundaries and per-spawner
budgets remain role text where hooks are absent. Its native collaboration
stream contributes only the observed minimum. A configured dollar limit
refuses Codex launch because that transport supplies no dollar counter.
The sandbox a routed run gets is the instance's election, `drive.sandbox` in
`dotln.config.json`: `host` (the default) keeps each host's own policy, and
`off` launches unsandboxed in the form each host documents, for every phase
worker a drive launches and for the live fixture's own router; an operator's own
router session keeps the policy it was started with, and a Codex phase under
`off` is told it has no approval step to request. On Claude, `off` passes `sandbox.enabled false`
through the launch's own `--settings`, which rank above the checkout's local
settings. On Codex, `host` keeps automatic approval review under the
workspace-write sandbox, and `off` passes `--sandbox danger-full-access`, which
Codex cannot combine with automatic review, under `exec`'s headless default of
no approvals; the sandboxing page calls that pairing full access. Any other
value refuses before launch naming the key. Each receipt records the selected
election and form and, apart from it, what the host applied: Codex names its
resolved sandbox and approval policy in the phase's own session rollout, Claude's
init row names its permission mode, and neither stream reports more
([WO-247-D006](../evidence/WO-247/decisions.md#wo-247-d006--the-sandbox-election-and-the-launch-form-each-host-documents);
the kit guide names the key). Under the default election the Codex invocation
enables outbound command network access for native workers and phase research;
its filesystem sandbox and automatic approval review remain enabled. The Codex router requests one-invocation outside-sandbox approval for
the literal driver command. Phase workers likewise request normal host approval
for authorized Git-metadata writes, including lifecycle completion's
intent-to-add check. Workspace-write protects the Git object database even
inside an admitted repository. Host denial stops the request; no persistent
allow rule is installed. Phase sessions also enable live web search. The router keeps web search
disabled and its status-only duty. This is a coarse host network allowance, not
an enforced read-only network filter; phase authority still limits effects.
Claude invocations allow the documented native API/OAuth, npm registry, Context7
and public GitHub domains through their inherited sandbox, retaining host deny
rules. Claude's generated router skill requests the ordinary host permission
flow for the single literal driver command using Bash's
`dangerouslyDisableSandbox` parameter. This runs the admitted launcher outside
the enclosing Bash sandbox, so each native phase can initialize its own host
sandbox. The same skill governs operator sessions and the live fixture; no
fixture-only command exclusion is installed. Host denial stops the router;
the observed PermissionDenied hook refuses further tools until a new operator
drive phrase, and native transport terminates a failed launcher immediately.
No setting is changed to override a denial. Phase sessions expose
WebSearch and WebFetch. A native proxy-tunnel
refusal stops the drive before another worker is launched; it is a connection
boundary, not a failed verification.

Workers can use the optional Context7 CLI, public GitHub reads and task-relevant
public web sources without inheriting unrelated MCP connections. Missing tools,
quotas and host restrictions must be reported as observed limits. Installed tools
and launch arguments alone do not establish successful retrieval. The isolated
live fixture requires actual lookup results and citations alongside its target
and document gates. Phase commands use an npm cache under the order's ignored
control state, and Node honors the host-supplied proxy. A bounded curl adapter
can search and retrieve public GitHub repositories without user configuration or
credentials when gh is unavailable; API rate limits still apply. These per-invocation choices change no user configuration,
grant no new publication or account-setting authority, and select no new Support.
A reusable research Support remains a possible later composition of these
capabilities (product 03's optional environment adapters).

The drive and status route show `awaiting-publish` when local checks in a
launchpad with an `origin` show no publication record for a reviewed branch.
The stop names each such branch and gives its publish command. The drive
also stops for the operator merge, an
operator finding or direction, a refused dispatch, repeated verification or
final-review failures, incomplete attempts or an exhausted budget. The
[operator reference](operator-reference.md#driving-an-order) explains how to
re-enter and what a declined close retains.
In an export, `UPSTREAM.md` lists the original decision at the kit's
source commit. [Publication evidence](../evidence/WO-298/decisions.md#wo-298-d002 "Core evidence").

Every live receipt names the code it ran on: `codeIdentity.source` is the
authoring checkout's gate code identity at the export the fixture installed,
beside the fixture trees' own hashes as provenance, and each launched role's row
carries `drivenStart`, the installed root's bytes plus the launch text, recorded
and not bounded. A met criterion that names a live lifecycle or drive stands on
its receipts: completion reads every receipt a met criterion cites, refuses such
a criterion that cites none or whose receipt's source identity differs from the
handoff identity, naming both, and records every cited receipt with whether it
matches, so another criterion may cite a receipt from earlier code as evidence of
what it recorded
([WO-247-D005](../evidence/WO-247/decisions.md#wo-247-d005--live-receipts-name-the-code-they-ran-on-and-completion-compares-it)).
How the Codex close of CLI 0.166.0 was declined, and what its reason admitted,
is in [WO-247's diagnosis](../evidence/WO-247/codex-close-refusal.md) and
§Model-specific notes; the earlier runs with no reason retained are in
[WO-192's native qualification](../evidence/WO-192/native-qualification.md).
Per-spawner `subagentCap` and the shared `drivenSessionCeiling` bound observed
admissions. Token and dollar limits remain unset by default; unavailable coverage
is reported, never counted as savings. The optional instance budget
`drivenPhaseTimeoutMs` sets a native phase attempt's duration in milliseconds
(a positive integer up to 2,147,483,647). The role's dispatch wall clock also
bounds every attempt, because a driven worker runs outside the gate, wrapper and
journal that bound a role session; an accepted overrun moves it as it does there.
A role with neither limit has no watchdog: required gates retain their own
deadlines, and the owner can still cancel the run. A caller's explicit deadline can shorten this budget,
never lengthen it; the run records both the configured and applied limits.
Qualification fixtures have a separate finite episode deadline. When configured, `dispatches.router.costUsd`
bounds accumulated phase-worker spending across attempts and re-entry; the run
reports that scope explicitly. It excludes the outer router's own model spending,
which is reported separately when available, so it is not a ceiling on the combined
cost. An unknown worker cost prevents the next launch. A configured router token
limit refuses dispatch while its counter is unavailable. Initial drives remain attended. Sources:
[WO-192 decisions](../evidence/WO-192/decisions.md) and
[host probe](../evidence/WO-192/host-probe.json).

The resident's `console-commands-v1` loopback surface serves these same terminal actions, including the release-close publish helper; the terminal permission hook's classifier and decider judge each one under the resident's compiled envelope and the console refuses what they deny or cannot classify, its terminal parser and lifecycle guards still apply, and console-actor receipts record it (product 04 §Console parity contract v1).

Load the generated role skill named by the cold-start table. Its procedure is
the session adapter to the detailed contract below. Claude's generated prompt
hook resolves the exact phrase and reiterates the selected order path; Codex
uses the same floor dispatch with its project skill. Keep `npm run harness --
check` green after changing the Contributor source and regenerating the bundle.

**The phrase records its own dispatch.** In Claude Code the generated
session hook does not merely resolve the phrase [WO-130, 2026-09-13](../evidence/WO-130/decisions.md). When
the canonical status lists the phrase's action (`next`, `fix`, `verify`,
`final-review`) among the legal next actions, the hook runs that `resume`
command itself, records the transition and delivers the command's briefing as
session context before any procedure loads. A phrase whose dispatch is already
recorded passes without a transition and receives the same briefing and
terminal receipt, projected read-only by `npm run resume -- briefing` from the
current phase, so a session that resumes a recorded repair, verification or
final review starts with the support list and intent instruction the recording
session received. While such a phase waits at a stop of its dispatch bound,
canonical status lists its own action again, and the phrase runs that command
to continue it (§Operator recovery controls). The hook journals the phrase
before it runs any command, so the command finds it. A lifecycle that cannot
project that briefing accepts the
prompt and supplies advisory context about the missing setup
([WO-130-D015](../evidence/WO-130/decisions.md#wo-130-d015)). A phrase that is
not legal in the current phase is accepted with the lifecycle's legal actions
and no automatic transition. **Operator correction during WO-131:** startup
and prompt submission must never block access to Claude or Codex. Missing
runtime, unreadable state, unavailable briefings and refused dispatches are
advisory at this boundary. Command-time guards still judge attempted effects;
an accepted prompt does not claim its dispatch ran. Worktree creation prepares
dependencies, pinned Chromium and hooks before launch. Raw or
interrupted checkouts can run the source-only `node scripts/bootstrap.mjs`
without a built adapter; read access stays available. Bootstrap disables npm
lifecycle scripts, installs the browser in the suite's cache, builds and emits
hooks. Failure preserves the checkout and names a retry. A
lifecycle that exposes no legal actions leaves the command to the role, and
Codex sessions still run the command explicitly (a resumed Codex session runs
`npm run resume -- briefing` itself). The prose duty this replaces was skipped in WO-130's repair
session and cost a second canonical gate
([WO-130-D011](../evidence/WO-130/decisions.md#wo-130-d011)). The dispatch is
admitted exactly as the ordinary `npm run resume -- <action>` command it
replaces: the same active-gate refusal and the same compiled writer-isolation
unit judge the equivalent invocation before the lifecycle runs, so a live
evidence gate or another session's live reservation refuses the dispatch with
the pre-tool hook's reason before any event, checkpoint or control projection
changes, an admitted dispatch holds the reservation the session's first write
would take, and `next` stays the metadata command it is on the tool path
([WO-130-D012](../evidence/WO-130/decisions.md#wo-130-d012)). The briefing
reaches only the model, so the hook also prints a one-line terminal receipt
naming the recorded command, work order, role and equipped supports, and the
delivered context requires the reply to open with the `I intend to` line
before any tool call ([WO-130-D013](../evidence/WO-130/decisions.md#wo-130-d013)).

A successful foreground lifecycle command may bind a roleless observed session
after checking the canonical transition; this observation grants no publication
authority. A failed canonical read skips binding with one advisory and retains
ordinary tool observations. Manual `harness begin` refuses every existing state
path; only lifecycle-owned automatic entry may upgrade valid roleless state.

**First-party session commands.** `scope expand:`, `conversation only:` and
`quality pass:` belong to the supported command vocabulary beside `resume:`,
`planning:` and `ideation:` and create no lifecycle event; what each one
authorizes is in the [operator reference](operator-reference.md#session-commands),
and every role's generated instructions carry the rule it applies, including
when optional supports are removed. Quoted examples of these prefixes are
discussion, not a dispatch. A message actually prefixed `ideation:` still
follows the ideation pipeline even when its subject is one of these commands.
The locked hand-written floor keeps its own wording; the cold-start table
includes the shared goal card and the refuter's separate subject boundary.

1. Run `npm run resume --silent -- status --json`. The JSON names the active work order
   and its authoritative path, the current phase, latest verification artifact
   and verdict, final review, latest actor attestation, effort drift, latest
   checkpoint, and legal next actions. Both `status` forms fold the canonical
   append-only legacy `docs/control/resume.jsonl` and per-order
   `docs/control/orders/WO-NNN.jsonl` segments; both are read-only, append no
   event and rewrite `docs/control/current.md` only under `status --refresh`.
   The Markdown file is
   a disposable human projection, never an API: lifecycle peers consume the
   JSON status, while an operator may read the Markdown. If either status form
   warns that the projection disagrees with the fold, trust the returned fold
   and run `npm run resume -- status --refresh`, which rewrites the file from
   the fold, appends no control event and prints the same status (WO-257);
   the next legal state-changing command also refreshes it; never repair it
   by hand.
   Timing is projection data: `recordedAt` is the latest event's append time or
   `null`; `elapsed` maps each phase's latest completed attempt to signed
   milliseconds or `"unknown"` when an endpoint predates the migration.
   Completed-phase timing projections do not affect legality or use recovered
   checkpoint times. Dispatch admission separately reads its live bound below.
   Present every operator-facing duration in hours and minutes, rounded to the
   nearest minute; machine-readable measurements and numeric flags retain their
   declared units (operator correction during WO-234, 2026-10-28).
   In a `wo-NNN` worktree, the branch selects its order. Append
   `--work-order WO-NNN` to override it or to select on main. Without a branch
   selection, one open order selects itself; when several are open, bare human
   `status` lists them, while `status --json` and transitions require the flag.
   Unknown IDs refuse and list the open orders. The JSON keeps the existing
   selected-order fields and adds `orders[]` with each known order's phase,
   latest verdict, append time, and elapsed phases. Status observes segments in
   this checkout, not unmerged changes in sibling worktrees. The Markdown
   projection lists all non-closed orders followed by the latest closed one.
   The additive `dependencies` field projects the selected authority through
   `scripts/lib/dependencies.mjs`: `{ source, entries, blocking }`, with source
   `typed` or `conservative-tokens` and a state on every entry. It is `null`
   when no order is selected. `resume activate` refuses before any event or
   checkpoint when a typed entry is unmet, naming its reason and corrective
   action: obtain the required passing closure or ancestor release, resolve
   the planning deferral, or edit the authority with a dated reviewed note.
   This computes dependency eligibility; legal transitions and recommended
   next work remain separate answers. Unmarked prose tokens never refuse
   activation. Closed and historical files are not backfilled.
2. Run the matching transition and follow the paths it prints — they are
   authoritative, and they are the whole briefing:

   | Operator says           | You run                                                                                                                                                                                                                    | You then                                                                                                                                                                                                                                                                 |
   | ----------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
   | `resume: status`        | `npm run resume -- status` (or `npm run resume --silent -- status --json` for a machine consumer)                                                                                                                          | report; both forms are read-only, append nothing, and do not rewrite a stale Markdown projection                                                                                                                                                                         |
   | `resume: times`         | `npm run resume --silent -- times`                                                                                                                                                                                         | report the read-only JSON observation in append order, its three source labels and count of local refs read; refuse missing/mismatched required refs; append nothing and leave the projection unchanged                                                                  |
   | `resume: next`          | `npm run resume -- next`                                                                                                                                                                                                   | in `active`, execute the emitted work-order path; in `closed`, name other in-flight orders; only when none remain, report between work orders and give the exact `worktree start` command                                                                                |
   | `resume: fix`           | `npm run resume -- fix`                                                                                                                                                                                                    | repair, reading BOTH the original work order and named failure source; if a repair was prematurely marked complete, the phrase may reopen it only while that unresolved source remains                                                                                   |
   | `resume: verify`        | `npm run resume -- verify`                                                                                                                                                                                                 | verify, writing the exact `VER-NNN` path it allocates                                                                                                                                                                                                                    |
   | `resume: final review`  | `npm run resume -- final-review`                                                                                                                                                                                           | review into the allocated `FINAL-NNN`; on pass, record it, commit the reviewed state, push only the WO branch, and open its PR                                                                                                                                           |
   | `resume: release close` | in a main-checkout session, dispatch `npm run resume -- release-close --work-order WO-NNN`, then run its printed `node <main>/scripts/release.mjs close WO-NNN --publish` helper there (`worktree publish` prints it too); a subject dispatch prints this route; use main's copy after subject removal | update main, consume reviewer gate, publish validated tag and Release, attempt cleanup, refresh each declared export sibling through its recorded checkout with one fast-forward commit to that sibling's main carrying core's tag name and the sibling's Release, and write `docs/control/local/retained/WO-NNN/release-close.json`; for a registered target order, fetch and fast-forward the clone's base, delete declared disposable output, remove the order's literal host rules, and tag and release the target only under `release.policy: declared`; rerun from updated main if Release creation fails or a starter refresh refuses. A target order is settled, and status reports it released, when a close of this activation that was no dry run recorded `no-release`, or, for a target that declares a release policy, recorded that target `published` or `current`, in both cases with its cleanup clean and its target removed, read over the attempts the close record keeps, so a later dry run or stopped attempt undoes nothing; a close that deleted the branch and left the target's release `prepared` routes to the release close again, never to a merge ([decision](../evidence/WO-276/decisions.md#wo-276-d087--part-m-as-built-a-target-order-closes-when-its-base-holds-the-reviewed-change-by-ancestry-a-squash-or-a-rebase-or-under-a-commit-named-for-it-the-instance-lists-its-authors-and-the-drive-settles-a-targets-own-release)) |
   | the operator accepts criterion N unmet (words captured) | `npm run resume -- waive N --reason <text> --capture <intake file> --capture-hash sha256:<digest> <actor-flags>` from the operator's terminal, a verifier or a reviewer session (WO-158) | a record that judges N gives it `"judgment": "waived"` with the waiver's `ordinal`; the order's executor never records a waiver; a waiver is recorded only from the operator's words asking for that criterion's waiver, never from words that call a criterion wrong or authorize a commit or a pull request (the fork's WO-021, where a Codex verifier recorded one from such words and the segment was repaired by hand; the 2026-11-01 pass); `retract` undoes a waiver recorded without them (WO-249) |
   | a criterion no candidate can meet as written (the verifier or the final reviewer judges it) | `npm run resume -- defect N --class bookkeeping\|later-phase\|absent-input\|host-behavior\|contradiction --evidence <text> <actor-flags>` in `verifying` or `final-review` (WO-249) | a record that judges N gives it `"judgment": "defective"` with the `class`, the defect record's `ordinal` and its own evidence, and the order goes on; the final review's record judges it the same way, a fail whose blocking finding names N disputes it and a `met` judgment stands over it; the order's executor never records one, and a launchpad order's pull-request body names it for the operator |
   | the operator retracts a waiver or a defect record (words captured) | `npm run resume -- retract <ordinal> --reason <text> --capture <intake file> --capture-hash sha256:<digest> <actor-flags>` in `verifying`, `verified`, `needs-fix`, `final-review` or `closed` (WO-249) | the record no longer stands and a criterion entry citing it is refused; in `closed` with the pull request unmerged the order returns to `needs-fix` and release close refuses until a repair, a verification and a final review follow; after the merge it is recorded from main and changes no phase; after release close it is refused |
   | the operator widened the order after its handoff (words captured) | `npm run resume -- reopen-handoff --reason <text> --capture <intake file> --capture-hash sha256:<digest> <actor-flags>` in `ready-to-verify` (WO-249) | the order returns to `active` or `repairing`, the phase its handoff left, with no unmet criteria; the next `implementation-ready` or `repair-complete` ends with a record of its own, the next `handoff-<n>.json` |
   | the operator withdraws the order (words captured) | `npm run resume -- withdraw --disposition failed\|superseded\|abandoned --reason <text> --capture <intake file> --capture-hash sha256:<digest> <actor-flags>` (WO-158) | stop: `withdrawn` is terminal, and only `npm run resume -- activate` of a changed revision with a new dated `**Reactivation (YYYY-MM-DD):**` note leaves it |
   | a recorded attestation, report path or checkpoint is wrong, or a recorded passing final review carries no product gate | `npm run resume -- correct <ordinal\|report-path> --set <field>=<value> --reason <text> <actor-flags>` (WO-158); `--set productGate=<evidenceRef>` binds a complete passing `npm test` row whose code identity is the one the pass recorded in its checkpoint and still the working tree's, once, and is the only correction legal in `closed` (WO-115) | never correct a verdict or edit a filed report; a wrong verdict takes a later report; a changed subject takes a fresh final review; publication and release close read the bound gate from the committed correction |
   | `operator override: off` | nothing in Claude, whose hook appends `OperatorOverrideRecorded`; otherwise the printed `npm run resume -- override-record ...` command (WO-158) | record what the override changed in the order's decisions |

   The operator's standing posture, reaffirmed 2026-09-25 (WO-161), is no
   host sandbox in Claude Code, Codex or Copilot. DotLn refusals plus the host
   permission mode are the boundary. The playbook's
   [harness safety baseline](../PLAYBOOK.md#harness-safety-baseline) and
   [security note](../AI-HARNESS-SECURITY.md#why-recovery-checkpoints-warn-under-sandboxed-codex)
   retain the checkpoint approval procedure only for Codex `workspace-write`
   plus `on-request`; full-access sessions have no such approval path. This
   is harness procedure, not lifecycle contract (relocated by WO-090,
   2026-09-20; scoped to the actual posture by WO-161).

3. Record your outcome when the deliverable, report and evidence exist.
   Completion runs `git diff --check` inline. Gate rows, session authorship,
   output reads, usage, projections and planning handoffs are advisory;
   illegal phases, a judgment's absent report and an absent or invalid
   `PhaseResult` record still refuse:
   `npm run resume -- implementation-ready <actor-flags>` (executor: the
   deliverable is built and its work-order evidence is green, so it is ready to
   verify), `npm run resume -- verification-result pass|fail <actor-flags>`,
   `npm run resume -- repair-complete <actor-flags>`, or
   `npm run resume -- final-review-result pass|fail <actor-flags>`. The required
   suffix is
   `--harness <harness> --harness-version <version> --model <model> --effort <effort> --source <source>`;
   use the exact usage printed by a refusal and never infer a value the harness
   did not expose. Each of the four completions reads the `PhaseResult` record
   its briefing names (§Verification review and attack), whose `actor` is
   these flags' normalized actor, one object. The command refuses a record
   whose actor differs from it and prints the object it expects. The source
   `operator-selected-model-effective-effort-unavailable` becomes
   `operator-attested`. The effort spellings `ultra`, `ultra code` and
   `ultracode` become `xhigh` with `mode: subagents` and their original
   spelling in `raw`. The record is validated before
   the event is appended, so no filed evidence is edited afterward.
   **A repair episode is not
   finished until `repair-complete` is recorded** — otherwise the next session
   resumes into the wrong phase. The remaining action,
   `npm run resume -- activate WO-NNN docs/work-orders/<file>.md`, opens a work
   order from phase `none` or `closed`; `npm run worktree -- start` runs it
   automatically when creating a work-order worktree, carries the main
   checkout's ignored local-terms list into it when one is registered there,
   then prints the shell-safe
   absolute `cd`, `codex`, and `resume: next` handoff. It does not launch or
   inspect Codex in this projection; the operator performs those three handoff
   steps manually. If the operator finds that a repair was incomplete after
   `repair-complete` but before re-verification, `resume: fix` may append
   another `RepairRequested` against the preserved failure source. It is refused
   for an initial implementation-ready state with no failure source. The
   corrected executor records a new `repair-complete`, producing a fresh
   checkpoint before the independent verifier is dispatched; it never edits or
   allocates a verification report itself.
4. Illegal transitions refuse and append nothing. A refusal means your
   understanding of the phase is wrong. Run the corrective command named in the
   refusal rather than forcing or working around it.

`resume: next` answers the selected order's lifecycle question; it does not select
a backlog order when the repository is between work orders. For evidence state,
read the [generated work-order index](../work-orders/README.md) for the active
and sequenced orders and [its history page](../work-orders/HISTORY.md) for the
settled ones; for recommendation, rationale, tracks, and human preflight, read
[`docs/planning/work-order-map.md`](../planning/work-order-map.md). Keep the
three answers separate: legal lifecycle transition, dependency/preflight
eligibility, and recommended choice. Never infer any of them from the next
integer. The map is a dated human projection, so revalidate its candidate
against the authoritative work order and current control evidence before
activation.

WO-026's generated index, two pages since WO-190 (`README.md` holds the
active line, the sequence with its lane pairs and the Active and Open cards;
`HISTORY.md` holds the settled cards and the sources and limits), observes
current headers and control evidence with a recorded snapshot of local
annotated release tag objects and the control segments contained in each
tagged revision. The pages are for people and no reader takes data back from
them. What the index observed outside this repository's files is committed in
two records, each with one writer: `docs/control/release-history.json` holds
that tag snapshot and `docs/control/workstream-observations.json` the target
facts of each workstream's row. An order's card is committed nowhere and is
derived again when it is needed: `npm run work-orders -- index --json` prints
the cards, the console reads that output, and the resident takes it from the
launcher that starts it
([WO-276-D033](../evidence/WO-276/decisions.md#wo-276-d033--what-this-part-changes-in-the-ported-readers-one-build-free-source-reader-no-committed-cards-one-parse-a-document)). Each card's criteria line shows a
criterion the handoff left unmet by its later criterion-level judgment (met
by a verification, waived or defective by ordinal) with the executor's
ordinal beside it, and as the current state only while no later judgment
exists. A failed final review or repair dispatch preserves that later
verification judgment; a fresh executor handoff needs its own later
verification, determined by the events' ordinals
([WO-257-D042](../evidence/WO-257/decisions.md#wo-257-d042--retain-later-criterion-judgments-and-name-the-feature-registry-regeneration)).
Prefix checks are per segment; a
sibling merge cannot shift another order's close ordinal. Run
`npm run work-orders -- index` after executor dispatch and before its evidence gate.
`implementation-ready` and `repair-complete` refresh the final index automatically,
then release the current Codex session's writer reservation after the result and
observations are recorded; `verification-result`, `final-review-result` and a
successful `release close --publish` release their session's the same way.
Finish authored writes before that command; reading
the resulting projections needs no new writer. No operator release command is
part of ordinary completion. Verification and final-review actors refresh
after dispatch and after recording their result. `npm run test:docs` includes
`index --check`: it reports a stale projection or a missing/changed recorded tag,
while reporting additional local release tags as newer evidence. Explicit
regeneration includes those tags. The executor's final index refresh is later
than the transition's immutable checkpoint and before writer release.

For completed actor usage, run
`npm run resume --silent -- usage [--json]`: it reports every known order using
only the canonical control segments. `byActor` groups by harness/version/model/
effort/account label and phase; `byWorkOrder` gives order totals and the same
groups within each order. `attempts` includes retries and failures, `elapsedMs`
sums known signed spans, and `unknown` counts attempts missing either endpoint.
Wall-clock spans include waiting and interruptions; overlapping orders can
overlap in the sums. Missing actors remain `unknown` and missing labels
`not-applicable`. Usage is independent of the current branch, accepts no
`--work-order`, recovers no checkpoint times, and rewrites nothing.

For a read-only view of live worktree projections, run
`npm run worktree -- constellation`. It enumerates `git worktree list`, reads
only Beacon directory/status metadata, and prints phase-ordered individuals
plus counts for at most twelve host-projected members. It appends nothing and
does not repair missing projections. Each state-changing resume append emits
the selected order's v2 Beacon; `status`, `times`, `briefing`, and `next` do not. A warning
about optional Beacon emission leaves the transition recorded: inspect status
and fix the projection problem before continuing; never repeat the transition
to obtain a Beacon. `.control-beacons/` is a rebuildable checkout-local cache.

An agent sweep that becomes replayable perception uses the current skeleton
build and an explicit host-provided request:

```sh
npm run build
npm run worktree -- constellation --agent <host-request.json> --log docs/observations/<name>.jsonl
```

The request contains `intent: { kind: "Observe", subject: "control-beacons" }`,
`audience` (`public` or `verifier`), `staleAfterMs`, `authority`, `evidence`, and
`revokedBy`. The host envelope must grant the matching
`observe.beacons.<audience>` effect and one `beaconSweeps` resource unit, with
valid expiry/evidence/revocations. Treat the request file as host input; a
worker cannot create its own authority by supplying JSON. Refusal records
`CommandRefused` and no observation. An allowed call persists the command
before scanning, then exactly one `BeaconObserved` and a result. The append-only
log is contained under `docs/observations/` and created mode 0600; it is
deliberate evidence, not a disposable cache. Default age policy is 20 minutes;
the recorded request may explicitly choose another threshold.

WO-022 additionally requires host-selected `senses` (`beacon-sight`, optionally
`fine-spectrum` and `composition`) and an `environment` with
`profileId: "beacon-perception-v1"`, matching `audience`, `mounts`, and empty
`writableSurfaces`, `modelTools` and `narrativeSurfaces`. Each mount supplies a
stable non-private `mountId`, absolute `path`, `access: "beacon-metadata"`,
`family: "individual" | "phase-group"`, and the complete known `addresses`
array. `controlBeaconAddress(WO-NNN)` derives the fixed basename. There are at
most twelve individual addresses and one group address. These are host inputs;
the worker neither chooses its mount nor creates an envelope. The compiled
capabilities and path-free mount record enter the request event. Physical paths
do not enter the observation log or the sparse projection. A new live request
without Beacon Sight or its mount is refused even if its envelope allows
Observe. `projectBeaconSparseTwin` previews that same decision without reading.

For restricted mounting, trusted host code calls `issueBeaconSession` and
`beaconSessionMount(root, order, capability)` from the control Beacon module.
The latter returns a physical mount record to the host; the matching `resume
next` briefing remains the only textual disclosure of its random directory.
Restricted directories are 0111 at rest, allowing known-name metadata access
and refusing enumeration. The host restores write access only around emission
and restores search-only access in `finally`. Ordinary worktree teardown
restores owner access only after all existing close/merge/material gates pass.

V3 emission uses an external host key supplied through the command-scoped
`DOTLN_BEACON_KEY_FILE`. `createBeaconKey`, `openBeaconKey`, and
`rotateBeaconKey` in `beacon-provenance.mjs` create/open/rotate that mode-0600
file outside every Git checkout; never put its bytes in a request, prompt,
fixture or log. A configured key selects sparse-required v3 for lifecycle
emission and keyed checks for agent sweeps. A missing key selection retains
legacy v2 emission, and a reader without a key labels reachable v3
`unverifiable-provenance`. An invalid configured key or failed v3 storage probe
does not fall back to v2. Rotation increments the epoch and requires reopening
long-lived key handles; epoch 255 refuses. The full codebook and its weak-signal
limit are in product 02. The bounded tests arrange fresh non-repository keys
and remove them afterward; no operator key is needed for `npm test`.

Optional restricted projection provisioning is a trusted host API,
`issueBeaconSession(root, workOrderId)`, returning a separate random capability.
Only `npm run resume -- next --beacon-session <capability>` for that selected
order reveals the restricted directory. Provision before the next transition
if the session needs its projection emitted. Keep capabilities out of shared
logs and public status; same-user process arguments/filesystem access are not
isolated by this mechanism. See 09 §Privacy and minimization for that boundary.

`resume: final review` and `resume: release close` carry narrowly scoped
external-effect authority. A passing final reviewer may commit the reviewed
state, push only its work-order branch, and open the mergeable PR; it may never
merge it. For a registered-target order the reviewer commits the reviewed
target change on its `wo-NNN` branch before recording the passing result,
commits the instance records on the order branch and, where the registration
keeps records in the target, files one records-only commit there. Under the
operator grant the reviewer may publish that head to a conventional branch
on the target's origin and open its pull request. The operator merges both.

An instance can authorize a draft at `verified` and name its actor. The
same command then uses `draft-body.md` under the order's evidence and
publishes the working tree. Core assigns no draft step. The Change table describes
the subject against its merge base with the target's base branch fetched at
publish, retaining the activation base when it is not an ancestor of that
merge base and naming it beside the described base when the two differ.

Release close of a target order fetches the target's base branch and
fast-forwards the clone's base branch before it judges containment. Release
close may create and push only the validated annotated tag, create the
matching GitHub Release as a projection of that tag's reviewed human layer, and
push one verified fast-forward commit to the `main` of each declared export
sibling from its recorded checkout (§Workflow closeout and releases, Starter
refresh); it may never edit a published Release, push core's `main` or any other
branch or repository, publish packages/binaries, or change repository settings. The operator retains PR merge
authority and explicitly supplies the release-close phrase before tag and
Release publication.

A final review ends with the version its opening event recorded. A review
opened before version 2 keeps its hand-written files. In version 2, write
each unread item as `{what, risk}`. For a pass, fill in `publication`
following [the forms](15-what-each-document-says.md#pull-request). Each
`open` item names its decision id, what remains and what reopens it.

Run `npm run release -- render WO-NNN` before the last document gate.
Read `PR.md` and `RELEASE-NOTES.md` beside the review, plus `TARGET-PR.md`
for a target. The title is the first heading. Before a pass, completion
screens the title, every line the order adds to the launchpad branch and
the new log entry that saves the forms. For a target it also applies the main
checkout's outward rules to the title, request and any reviewed notes
selected for a declared release.

Correct a refused line at its source. For rendered text, edit the record.
If the new log entry contains a refused form description, correct it in
`document-forms.json`. A form edit changes the inputs to the launchpad
gate. Render again, run the checks the briefing names and retry the same review.
Confirm review terms at publish time against the composed body.
[Branch and log screening](../evidence/WO-354/decisions.md#wo-354-d056--check-the-line-that-saves-the-forms "Core evidence")

Completion compares the files, excluding the meter, and consumes the
document row without rewriting them. The pass saves both forms in
`FinalReviewCompleted.publicationForms`. Later checks use those forms and
the accepted record, even if a planning pass changes a form or feedback
adds a follow-up. A failed review saves no forms. Readers of draft notes
use the forms at the commit that holds the notes. After a pass, commit
the reviewed state and run the printed line.
[Draft notes](../evidence/WO-354/decisions.md#wo-354-d054--read-draft-notes-at-their-own-commit "Core evidence")
[Acceptance decision](../evidence/WO-354/decisions.md#wo-354-d030--keep-the-forms-accepted-at-the-pass "Core evidence")
[Publication decision](../evidence/WO-354/decisions.md#wo-354-d004--render-one-publication-from-the-final-review "Core evidence")

```bash
node scripts/worktree.mjs publish WO-NNN
```

The reviewer and the drive use this spelling in the launchpad. Inside the
target checkout the command uses the launchpad script's absolute path,
with no environment prefix. The host decides there. Run the same line
again for the records after publishing the target. The log must show the
reviewed head (including a filed records commit where due) before the
records become next. An open request for the published order head ends
the sequence. The explicit flags on earlier orders still work.
[Publication decisions](../evidence/WO-353/decisions.md#wo-353-d003 "Core evidence")

The helper first runs the release-surface preflight and validates the committed
five-section `RELEASE-NOTES.md` beside the final-review report. The current
`PR.md` and notes must use one physical source line per prose paragraph or
list-item paragraph, retaining separate lines only for semantic Markdown
structure; the helper transports those reviewed bytes without reflowing them.
Only then does it preflight GitHub CLI, push the work-order branch, open the PR,
and print the exact post-merge release-close handoff.

`main` is protected by a GitHub ruleset requiring a PR. The classic branch
protection endpoint can return 404 while that ruleset is active, so its result
alone must never justify a direct push. The workflow has no direct-main-push
path; ruleset-aware API preflight remains a separate hardening candidate.

The operator's own copy of this loop lives in `docs/PLAYBOOK.md`; this section
is the executor's half of the same contract.

### Derived work and intent

`npm run dotln -- intent "Describe the work"` files a draft authority in the
configured derived root and prints its identity and path. Filing does not
activate or execute it. A resident with a covering `intent` portfolio and
admitted operator grants admits the unchanged draft itself: it screens the
issue, compiles its contract and derives surfaces, then records
`IntentAdmitted`, stating why standing authorization supersedes the draft's
human-review constraint, before it materializes or dispatches anything.
Uncovered, ambiguous, malformed or over-ceiling inputs record a permanent
`IntentHeld` and dispatch nothing. Without that authorization, review the
objective, replace placeholder criteria, fill in surfaces, dependencies and
release classification, then use the printed identity/path with
`resume activate` or `worktree start`.
The same draft is visible in the work-order index. `resume status --json
--work-order WO-NNN` exposes its allocation provenance and phase `none`; the
index and runtime status label that phase `draft`.

`npm run dotln -- vertical ISSUE --store DIRECTORY` runs the same persisted
continuation on demand. Both entries share one admission ledger, converge at
the accepted binding and never repeat a completed step, and a failure names
its step. The baseline consumes reviewed, source-bound assertion judgments and
parses no English. The skeleton README documents the store inputs, the
judgment schema, holds, recovery and evidence limits.

Runtime and future UI consumers import `materializeOrder` from
`scripts/lib/derived-orders.mjs`. Pass a complete compiler `WorkOrder`, public
provenance `{ kind: "runtime" | "ui", sourceId: "stable-request-key" }`, and
options `{ root, dependencies, surfaces, releaseClassification, activate }`.
`root` defaults to the selected launchpad, typed dependencies and surfaces to
empty arrays, release classification to `minor`, and activation to `true`.
The result carries `{ workOrderId, workOrderPath, provenance, workOrder, phase }`.
The input is unchanged; the returned work order carries the allocated identity.
Use that identity when compiling downstream graphs or configuring resident
actors. Do not replace a hashed `CompiledProgram`'s identity after compilation.
`repo` must be `self` or a configured public repository id with its full base
commit; committed authority/control records must contain public material only.

An allocation is an append-only `WorkOrderIdentityAllocated` event in the usual
per-order segment. It retains the initial authority and compiled contract so a
retry can restore a missing file after interruption. It also records
`sectionsHash`, the digest of the generated section set it was written under,
and the fold validates the retained authority against that set (an event
without one uses the WO-120 set), so a later section change leaves it foldable.
A corrupt retained authority makes only its own order unreadable: other control
reads continue, selecting that order names its segment, and the derived-order
write path refuses until it is repaired (WO-157; WO-120 D007). Existing files are never
overwritten. The same provenance key with changed inputs refuses; use a new key
for different work. The same key with identical inputs reuses the identity and
never reactivates an already activated order. An edited draft requires explicit
human-reviewed activation. A missing file for an already activated order refuses
rather than restoring an obsolete draft over potentially reviewed work.

All materializers in one shared launchpad use the existing inspected worker
lock; independent checkouts are not a distributed allocator. Range exhaustion
refuses with the configured bounds. Existing handwritten/control identities
are skipped. `dotln status --store <directory> --json` adds `derivedOrders` from
the same selected launchpad control fold (use `DOTLN_LAUNCHPAD` when needed),
including provenance and current lifecycle phase. The resident persists and
recompiles the returned identity across an actual host restart; UI filing
remains a separate consumer.

### Declaring a portfolio

Unattended work is preauthorized by editing reviewed text, not by a phrase
[WO-100, 2026-09-22](../evidence/WO-100/decisions.md). Declare a portfolio under `portfolios` in the
launchpad's `dotln.config.json`, keyed by its id:

```json
{
  "version": 1,
  "portfolios": {
    "gardener-5s": {
      "version": 1,
      "repo": "scratch",
      "mechanics": ["shine", "sort"],
      "surfaces": ["docs", "loose/guide.md", "src"],
      "phases": {
        "widen": {
          "effects": ["git.local", "repo.read", "repo.write", "shell.run"],
          "files": 1
        },
        "peak": {
          "effects": ["git.local", "repo.read", "repo.write", "shell.run"],
          "files": 2
        }
      },
      "budget": { "episodes": 2, "wallMs": 600000 },
      "verification": {
        "failing-lint": ["node checks/lint.cjs"],
        "failing-test": ["node checks/test.cjs"]
      }
    }
  }
}
```

`mechanics` names the 5S pieces that compile today; `surfaces` are
repository-relative files or directories; `phases` keys are the resident
policy's compiled presence phases, each with the exact effects and file count
an order may carry there; `verification` gives the exact commands WO-054 runs
for each candidate kind. `repo` is `self` or a repository registered under
`repositories` (`scratch` in the example), and a
ceiling outside that repository's `authorityProfile` refuses by path. A
resident binds the loaded portfolio with the target's full 40-hex base commit
id, the only form WO-054 prepares, as its `portfolio` configuration field and runs `portfolio` actors, each reserving
at least its phase ceiling's files, in the phases it names; the resident admits
the binding only inside the compiled floor and each phase's effective envelope,
which must grant a source-change writer. `node scripts/resident-bind.mjs
--portfolio <id> --template <resident.json> --base <commit>` builds that
binding from the loaded entry and compiles the template's graph and
environment under the bound repository's registered `authorityProfile` (a
`self` portfolio has no profile and is refused); `--check <store>` refuses a
store whose portfolio differs from the loaded entry, whose compiled floor
departs from that profile (naming the repository, the profile and each
constraint), or whose profile cannot be read (WO-157). Name commands that test
what each kind promises: WO-054 judges exactly those commands, and the host
itself checks a Sort move's relocation, every order's surfaces and, since
WO-157, the committed path count against the envelope's `files` and any
removal or type change, which only a declared Sort move may make without
`repo.delete`. Every derived order is a WO-120 record
(`provenance.kind: "runtime"`) in the ordinary index and lifecycle; its
authority names the `host-policy` grant. Its provenance key names the
portfolio, version, bound base and candidate, so a new version or a new base
starts a fresh attempt set; the operator's own repositories join only by an
explicit portfolio edit. No
resume phrase changes, and the manual one-slot protocol remains authoritative
for hand-written orders. The skeleton README's portfolio section is the
runbook.

An intent portfolio adds `"class": "intent"`, a registered target with an
authority profile (never `self`) and exact test commands under
`verification.intent`. Remote effects also need operator grants that contain
only remote effects. Admission intersects the phase envelope, the portfolio's
surfaces and budget, and the grants. Discovery portfolios keep their shape.

### Where the control plane finds its documents

Every command above resolves its document roots and its repository root
through one loader, `scripts/lib/config.mjs` [WO-069, 2026-09-21](../evidence/WO-069/decisions.md).
Nothing else in `scripts/` holds a literal `docs/...` root or derives the
repository from its own module URL, and `scripts/test-configuration-root.mjs`
refuses both.

Two committed records under the control root hold what the work-order index
observed outside this repository's files, each with one writer:
`release-history.json`, the release tags the index pages and the roadmap's
release block were rendered from, and `workstream-observations.json`, the
target facts each workstream's row was rendered from. `npm run work-orders --
index` writes both with the pages, and `index --check` reads them, so the
check looks up no tag and needs no target checkout. Where one is missing the
check fails naming that command, which an instance runs once after taking
the release that introduced the records
([WO-276-D033](../evidence/WO-276/decisions.md#wo-276-d033--what-this-part-changes-in-the-ported-readers-one-build-free-source-reader-no-committed-cards-one-parse-a-document)).
The index's refresh appends the release tags that arrived since and writes
no product document: the roadmap's release block stays valid for the rows
it holds, the docs check reports the tags recorded since as newer ones
without refusing, and `npm run release -- list --markdown --write` adds
their rows and renders the index with the record it extends
([WO-276-D046](../evidence/WO-276/decisions.md#wo-276-d046--correction-two-repairs-of-this-morning-broke-other-consumers-and-are-replaced-what-the-stopped-run-deferred-the-third-critics-points-judged)).

The **launchpad** is the directory whose documents a session owns. It is found
in this order:

1. `DOTLN_LAUNCHPAD`, resolved against the working directory. It must name an
   existing directory; this is how a session running inside a target worktree
   names the launchpad it writes into.
2. Walking up from the running `scripts/` checkout to the first directory that
   contains `dotln.config.json` or is a Git top level.
3. The scripts' own checkout, when that ascent reaches neither.

The working directory never selects a launchpad. A copied script tree is
routinely driven from an unrelated directory, and a working-directory ascent
would let one checkout's session write into another checkout's documents.

Target orders pair a code worktree with a launchpad order worktree. Run that
launchpad's scripts, or name it with `DOTLN_LAUNCHPAD`; its ignored target
registry selects the order by branch. A registration lands on its order's
branch before `main`: `worktree clone <id> <absolute-path>` records into the
main checkout's ignored clone map and accepts an id that either the main
checkout or the running checkout declares, so a registration order records
its clone before the merge, while `worktree start` reads the merged
registration from `main`. Selection compares physical launchpad
identity, so alternate spellings keep the same order. With repository
declarations or a target registry, an unregistered foreign directory selects
no order; `status --json` then refuses with a nonzero exit. A passing final
review binds the clean target commit and its review gate, linting only the commits
from the subject's merge base with the clone's fetched base-branch ref
(`refs/remotes/origin/<baseBranch>`) when the activation base is its ancestor,
otherwise from the activation base; review does not fetch, and an absent ref
keeps the activation-base range with the absence named in any refusal. Reports are drafted
in the launchpad. Where a target order's records then go is its
registration's `records` value ([decision](../evidence/WO-276/decisions.md#wo-276-d090--part-n-as-built-a-registration-says-whether-its-orders-records-are-filed-into-the-target-or-stay-in-the-instance-mains-value-governs-every-reader-and-a-committed-records-binding-decides-an-order-in-flight)). With `target`, the value
when the key is absent, `resume target-records` copies the order and moves
its decisions and filed reports into the target's `documentationRoot`,
retaining control state, raw evidence and links in the launchpad. With
`instance` nothing is moved: no records step is offered, the command refuses
naming the setting, and the records stay in the launchpad's own layout as a
self order's do. A records binding an order has committed decides that order:
records already filed stay in the target whatever the registration now says,
and an order whose registration changes to `target` before any is filed is
offered the step again. The value is main's: status, the briefing, the
records action and the order publish read main's configuration and the
target publish main's committed one, so an order branch whose own copy of
the file lags main or runs ahead of it is offered exactly what the publishes
require, and no state leaves an order that neither value publishes. The
records action refuses, filing nothing, where main's registration cannot be
read. Under `instance` the target publish also refuses a reviewed change
that adds or edits one of the paths the records step would write, naming
it, and exempts no path of the change from the identifier rule as a record.
It judges the reviewed tree, not the paths the change touched: such a path
the target's base already held is left alone, and a change that removes one
files nothing and is published
([WO-276-D131](../evidence/WO-276/decisions.md#wo-276-d131--the-repair-of-ver-002-ten-findings-in-code-each-closed-as-the-class-it-names)).
The plan-first directory is `<evidence root>/WO-NNN/plan-first/` for a self
order and for a target order whose registration keeps records in the
instance, and `evidence/WO-NNN/plan-first/` under the target's
`documentationRoot` for a target order whose registration files them into
the target. `plan.md` and `proposal.md` are regenerated with revision
markers; `conversation.md` is appended under dated writer headings. Under
`target` these files are born in the target and `target-records` does not
move them. Under `instance` they are documents of the instance: the
lifecycle reads and binds them from the launchpad, and the conversation is
screened where it is, by the screen command and by the publication check
alike, as a self order's is. The directory follows the order's own
checkout of the registration, which is main's as the order branched or last
integrated it, so that it does not move under a proposed plan when main
changes; where the order's own value does change under one, the approval
no longer stands and the refusal names where the documents are and where
they are now read from. A change of main's value alone leaves an approved
plan approved and its documents in place, and the records step and both
publishes then follow main. Plan documents kept in the target are committed
with the reviewed change, and the target publish refuses their paths by the
identifier rule, since they carry the order's number, under either value;
kept in the instance they are no part of the target's change. A private
target conversation kept in the target is screened only when a passage leaves it; a public self
conversation is itself a screened publication input.

The moved-record readers check the ignored clone mapping in the running
launchpad checkout, then the primary checkout whose Git directory is the
common Git directory, then a worktree on `main`. The primary checkout may
hold any branch; keeping the mapping there lets secondary update worktrees
run their gates and regenerate meta artifacts. With no mapping in those
places, the refusal names all three and the required arrangement.

`dotln.config.json` at the launchpad root declares schema `version: 1` and the
optional sections `roots`, `classes`, `repositories`, `build`, `release`, `kit`, `drive`, `features`, `derivedOrders`, `portfolios` (§Declaring a portfolio), `historicalWorkOrders` and `contributions`. **Its absence
means today's layout, byte for byte**, with no pre-control historical order and no
contributor sign-off exemption, so `status --json`, `current.md`, the generated
index, `times`, `usage` and a release manifest derived over the real log are
unchanged by its introduction. `features` accepts `"<id>": true|false` or
`"<id>": { "on": boolean, "note": "operator reason" }`. The registry in
`scripts/lib/feature-registry.mjs` defines each default, scope, meaning,
election key and consumer; `scripts/lib/features.mjs` reads the elections
through it and `scripts/lib/config.mjs` validates a declared section through
it, so neither reader imports the other. `npm run features -- list` shows
the inventory (`--json` for
data); `render` writes the effective table at `docs/control/FEATURES.md`
under the configured control root, and `check` refuses stale output.
`npm run meta` renders it and the document gate checks it. `npm run sync`
refreshes the installed harness before rendering metadata, so the inventory
uses the current refusal count after a kit update. Existing keys
remain in place, with budget values attributed to the budgets file;
unread release switches and saved build loadout/profile keys are identified
explicitly; the `plan-first` row names its host consumer. The subagent-cap row follows
its runtime reader at the default budget path even when the control root is
relocated; other budget rows follow their configured-root readers. The refusal classes, writer reservation and clean-room floor
remain fixed. The render cost measurement and compatibility decisions are
recorded in [WO-241's decisions](../evidence/WO-241/decisions.md), including the
whole-command measurements and their limits.
This repository ships the file with
`historicalWorkOrders` naming `WO-001` and `WO-002` and `contributions.operatorAuthor`
naming the operator's public author identity, and no other section (WO-218); an
exported instance declares its own pre-control ids and exemption or neither, because
the kit supplies none. `historicalWorkOrders` lists distinct `WO-NNN` ids that the
index shows as historical and that no typed dependency may name as hard or
satisfied. Historical planning judgments use that declaration at their recorded
revision; an absent list remains empty. `contributions.operatorAuthor` is one
`Name <email>` identity the
contribution check exempts from sign-off, never read from Git configuration.
`kit.applyInstanceActions` defaults to false; true permits `launchpad export --update <dir> --apply` to perform the kit's declared instance actions.

`roots` maps a root name to a relative POSIX path inside the launchpad. The
names are `docs` (the document base), `control`, `orders`, `workOrders`,
`verifications`, `finalReviews`, `evidence`, `releases`, `planning`,
`refutations`, `derivedWorkOrders`, `publication`, `intake`, `workstreams`, `lineage`, `product`,
`discovery`, `observations`, `decisions`, `siblings` and `repositoryProfiles` (default
`docs/repositories`). An undeclared root defaults under
the document base — `orders` under `control` and `refutations` under `planning`
— with `derivedWorkOrders` under `workOrders/derived`, so moving a parent moves
its children unless the launchpad moves them too. A root moved outside `docs/`
is marked as documentation in `.gitattributes` when it is moved
(`<root>/** dotln-documentation`): the gate's code identity sets documents
aside by the name `docs/` and by that mark (§Discipline, write once, run
once) and reads no configured root. Under an unmarked root every document
and record an order commits counts as a change of code, so the test rows
recorded before the commit stand at an identity the tree no longer has, and
the order's own publish is refused with `WO-NNN has no recorded passing
reviewer npm test row`
([decision](../evidence/WO-276/decisions.md#wo-276-d093--part-o-begins-on-checkpoint-43-an-initiatives-layout-is-a-section-of-its-workstream-document-planned-items-are-not-orders-and-a-pass-files-the-next-wave-and-the-twenty-seventh-critics-four-points)). `derivedOrders` declares
`first` and `last` as inclusive `WO-NNN` bounds, defaulting to `WO-900` and
`WO-999`; reversed or malformed ranges refuse.
`repositories` is an object keyed by a public repository id. `self` is implicit
and cannot be registered. Each target value declares `baseBranch`, a relative
POSIX `worktreeParent`, a `repositoryClass` naming an entry in `classes`, and a complete
`authorityProfile` in the domain model's `AuthorityEnvelope` shape. The loaded
entry carries its key as `id`; no absolute repository or worktree path belongs
in committed registration. Unknown entry or envelope fields and malformed
effect patterns, limits, expiry or revocation predicates refuse with the
configuration path. `build` carries the launchpad's saved `loadout`, `profile`
and instance `overlay`, and `release` carries the surface toggles `readmeBlock`,
`componentVersions`, `corpus` and `publicationCheck`. Version 1 validates and
exposes these sections; the orders that own `build` and `release` consume
them. `release.displayName` supplies the release claim's name, defaults to
`DotLn`, and admits at most 64 UTF-16 code units of well-formed Unicode.
Historical release recognition keeps its existing name-shape contract.

`classes` maps each class id to `{ checks: string[], supports: string[] }`.
The host adapter unions checks into each member order's compiled
`requiredEvidence` and equips its declared support ids in the existing link
group. Checks must already be declared by the launchpad's active WorkOrder,
authority envelope or support definitions; unknown checks or supports and
support authority widening refuse with `CLASS LAYER: <id>`. The existing
compiler support floor stays binding; the exact-grant exception below belongs
to registered profile allowances. Composition is additive: launchpad → class → repository, with no check-removal operation.
An earlier registration supplies an empty declaration for its class when it
needs no shared checks or supports.

A registration may name a launchpad-relative `profile` document, conventionally
under `repositoryProfiles`; the [profile convention](../repositories/README.md)
covers its purpose, demonstrated standards, commands, startup, branch and
pull-request policy, pinned upstream references and optional `dotln-discovery`
block. The executor reads it on demand for the order's `Repository:` id, never
at cold start. Repository conventions prevail over its class's where stated;
prose cannot relax the authority floor. Activation checks only that a declared
path is a readable, contained regular file, naming it on refusal. No declaration
activates with one missing-profile advisory. The registration may also declare
`automationLogins` for machine accounts and `linkHosts` for automation's links;
both default to empty. The target request carries them to the observer: named
accounts join bot-type authors as automated review, and their comments may link
to these hosts beside the forge host. Other screening, triage and verification
remain unchanged; a declaration confers no trust. The direct observer accepts
`--request <target-request.json>` alongside its store and number to load them.

A target work order names its registered repository with one leading
`**Repository:** <id>` line. At `worktree start`, the host fetches the
registration's `baseBranch` from the clone's `origin` and starts at the
returned commit. If the fetch fails or times out, the start uses
`refs/remotes/origin/<baseBranch>`. A clone without `origin` supplies
`refs/heads/<baseBranch>`. The advisory gives the fallback commit and its
committer date. To build against a particular revision, file
`**Repository:** <id> @ <base-commit>` with its full 40- or 64-hex commit.
An order for the launchpad itself omits the field.

The host makes that fetch from a repository of its own, at the first
address `origin` has configured. It uses none of the clone's transport
settings and leaves the clone's base branch and remote-tracking refs where
they were. For both forms of the line it creates the target worktree with
the clone's hooks off, so a `post-checkout` hook does not run in the start.
Git commands a session runs in the worktree afterwards use the target's
hooks as before. [Hooks at the start](../evidence/WO-291/decisions.md#wo-291-d020--the-start-runs-none-of-the-clones-hooks-for-either-form-of-the-line "Core evidence")

When a fetch fails or reaches its deadline, checkout uses the objects
already in the registered clone. A partial clone may hold the commit
while a file needed to check it out is missing. The start then names a
missing object, keeps the commit pending and stops before creating the
worktrees. Restore the required objects in the clone and retry the
printed start command. [Partial-clone recovery](../evidence/WO-291/decisions.md#wo-291-d013--when-a-cached-commit-lacks-checkout-content "Core evidence")

Activation records the target's `repositoryId` and `baseCommit` in the
control log. Status and the generated index show that pair. A retry uses
the commit the pending start recorded. Direct activation of an unpinned
order needs its started worktree. A withdrawal before start records the
repository id and any pin the order actually declared. Physical paths stay
in the local registry. An unknown id, malformed pin or unreadable declared
profile refuses activation. [Target order bases](../evidence/WO-291/decisions.md#wo-291-d002--resolve-the-base-once "Core evidence")

An optional leading `**Workstream:** WS-NNN` field groups the order under a
matching document in the configured `workstreams` root; the index validates
its JSON membership block and records target facts for the board, with
`track: separate` members outside the serial queue and `self` for an absent
Repository field ([convention](../workstreams/README.md)).
A closed member without the field is admitted from that document with an
advisory; open members still require it. A self member's base and integration
target both read the launchpad's `refs/heads/main`, so it remains `current`,
stale `no`, when refreshed from a planning or update branch. Adding one exact
leading `**Workstream:** WS-NNN` line to an order whose filed amendment source
lacked it preserves the amendment binding. Bindings a previous release made
with that field already present also remain matched; other changed bytes
remain bound under either representation. Both field representations are
checked for every historical title format, including activation-placeholder
bindings.
A field-only grouping change on a judged order still uses `amend-order` to
record its authorization; that binding retains the field. Release-title
assignment or retiming alone still needs no amendment.

The host compiles a registered profile through the existing monotone authority
floor. Profile denials and its expiry, resource, evidence and revocation
constraints narrow the active base; repository evidence also joins the
WorkOrder without removing class checks. Exact profile allowances outside either
the base envelope or the base WorkOrder operation lists enter through one
retained `registered-repository` grant; applying the same widening without that
exact grant refuses with `AUTHORITY WIDENING`. Wildcard widening remains
unsupported rather than silently broadening the active definition. An existing
grant that would override a profile denial also refuses instead of weakening
the registered restriction.

Validation is positive and unknown keys refuse. A malformed file names its own
path in the refusal, and a root that is absolute, escapes the launchpad, or uses
`.` or `..` is refused by name. One scope limit is recorded rather than
implied: the compiled packages under `packages/` still resolve their own
Git-ignored local harness lane (`docs/control/local/...`) and are not part of
this loader's subject; WO-070 owns the kit's side of that dependency.

When the control plane locates documents in an order's worktree, it reads
the configuration version and the declared document roots there. The order
can introduce a section or feature that only its own kit understands.
The control plane supplies the drive's settings, worker selections and
repository registrations. A malformed document root still stops the
lookup and names the worktree's configuration file.
[Configuration ownership](../evidence/WO-294/decisions.md#wo-294-d003 "Core evidence")

## Independent workflows and integration

A worktree's gate judges only what its branch can see, records the shared refs it saw at start and end, and names those that moved since its previous run or during the run when a task fails ([WO-198](../work-orders/WO-198-a-worktree-gate-names-what-moved.md)).
An earlier row with a missing or malformed snapshot, or a failed history lookup, supplies no comparison baseline; neither blocks recording the failed gate, and valid start/end snapshots still report movement during that run.
A clean unresolved branch read records `absent` and participates in comparisons; a failed shared-ref read records `unreadable` rather than a partial count, withholds only its own field's comparison, and never changes the gate's result, row or summary.

Each work order's implementation and verification progress independently of every other order's phase [[WO-041 breakout](../evidence/WO-041/ideation.md), 2026-09-07]. Do not require another lane to finish, verify, merge, or release before these transitions. A published dependency needed to implement a feature is still a real input dependency; paired-wave barriers and a verifier-reserve rule tied to the number of waiting orders are not. Actual available actors and one writer per worktree bound resource use. Two work orders run in parallel worktrees as a matter of course: the sequence is ordered in lane pairs whose orders name disjoint primary surfaces and share no hard edge [[R1 replan pass](../planning/passes/r1-replan-2026-09-16.md), 2026-09-16]. The second lane is by preference an evidence-only or machinery order that touches surfaces the delivery order does not, so its integration has no release retime and no source merge; two operator-assisted orders never share a pair [[vision-into-use pass](../planning/passes/vision-into-use-2026-09-17.md), 2026-09-17].

The operator voluntarily takes one order from final review through PR, merge, and release close before bringing another into final review. Preserve that discipline in handoffs; it is not an enforced cross-order transition gate. It leaves other orders free to implement and verify during that window. A gate for this final-review window is an open option, not authorized implementation. The integrating final-review session owns routine integration within its window, without requiring the operator to arrange earlier sibling phases.

Verification judges its recorded subject. When upstream moves, the integrating actor owns the merge and an explicit assessment of which acceptance claims, if any, changed. Incorporating independently reviewed upstream work, regenerating projections, reconciling additive documentation or independent manifest fields, and retiming an unpublished release under its existing classification are permitted final-review integration work when they preserve behavior, contracts, authority, and acceptance. A new base, a sibling's publication, a text conflict, a changed whole-tree hash or a version collision alone is never a failed review, a finding, a repair or a new verification; a verifier who meets one records it as an observation for the reviewer [R1 replan pass, 2026-09-16](../planning/passes/r1-replan-2026-09-16.md). Preserve every original report and source revision; the final report names both bases, resolved paths, carried-forward claims, and checks on the integrated result. It must not pretend an old verdict judged new bytes.

Run the affected executable checks and release/publication preflights on the integrated tree. Feedback evidence uses its declared dependency projection, so workspace release versions and license labels do not demand another live audit. Source, executable configuration, dependency, contract, or acceptance changes still need evidence for the claims they affect. If an integration resolution requires new behavioral code, or a check reveals an actual acceptance defect, return that bounded finding through repair and fresh independent verification; unchanged claims are carried forward with their original evidence. A reviewer never writes a behavioral fix and certifies it. Integration bookkeeping alone must not create a new `VER-NNN`, a failed `FINAL-NNN`, or a repair event.

The existing resume phrases remain the operator interface. The actor performing a handoff completes authorized integration chores within that session. `npm run release -- prepare` handles a colliding target, the README claim, and the integration decision under the recorded release classification. It uses origin's tag observation; `--local` deliberately uses only the fetched local tag snapshot. It never publishes, alters component versions, or appends control events. A missing component bump against the verified branch baseline remains an executor defect. A component bump that was valid at verification may be retimed during integration if upstream consumed the same version, preserving its already-declared compatibility impact and recording that evidence; this is distinct from omitting the original bump. `npm run test:docs` runs `check-surfaces --local` as a preflight against annotated local releases in the subject's own `HEAD` ancestry. Worktrees share tag refs, so an unintegrated sibling's newer tag is excluded from this verification baseline. `worktree publish` / `release close` retain the authoritative remote check on the integrated result. No command acquires authority from a sibling's phase.

Run `npm run worktree -- integrate WO-NNN` inside the matching worktree or run
main's current `scripts/worktree.mjs integrate WO-NNN` from main; Git's
worktree registry selects the matching branch and its writer lock still applies
([WO-079](../work-orders/WO-079-worktree-sync.md), the successor to WO-033's
sync proposal). After resolving its upstream and the no-op check below, it
checkpoints current work without a lifecycle event, keeps a named
include-untracked stash until application completes, fast-forwards an
uncommitted branch or starts a non-rewriting merge, applies the stash, and
regenerates the projections below. Ignored intake requires
`--intake-backup <archive.zip>` naming an external archive whose bytes match
the current intake; `npm run backup:intake -- <authorized-directory>` creates
one. The helper is admitted in `active`, `repairing` and `final-review`. An active
worktree uses local main; repair and final review fetch origin/main and tags
first. When that upstream is already an ancestor of HEAD, the helper reports
that it took in nothing before any checkpoint, stash or merge scratch, and
prints the checks the order owes (§Preflight before the full gate). It
refuses while a live host lane names either the worktree or main's checkout,
naming the holder and retry; while a planning pass has the primary checkout
off main, that primary checkout stands for main's.
Executors integrate only at these lifecycle points: before formatting, sync
and the closeout checks when main moved; never during a live gate or on
their own initiative inside a handoff. Final review integrates at its named
entry point.
The helper records that phase,
makes its preservation recovery commit and any necessary merge commit with
hooks disabled through invocation-local flags, and records both identities in
the integration receipt. It never reads a sibling's phase as admission authority.
The helper refuses an intent-to-add entry (left by `git add -N`) before it
writes anything, and again at `--continue`, naming each path and the remedy
`git add -- <paths>`, because the include-untracked stash can neither save nor
re-apply one (WO-100 D017). A stash push that fails for any other reason with
nothing stashed removes the pending receipt (or restores the completed receipt
it replaced) and prints Git's error, so a fresh run proceeds once the cause is
fixed. When Git stores the stash and then fails (for example cleaning a file it
cannot remove), nothing is merged, the receipt records the stash at stage
`preserved`, and `--continue` resumes at the merge once the tree is clean,
because the stash holds its content; `git stash apply <sha>` and removing the
receipt starts again instead. Only a new stash entry carrying this
integration's name and base commit counts as its own, since the stash stack is
shared by every worktree ([WO-157](../work-orders/WO-157-closeout-followups.md)).

The command lists authored conflicts and exits nonzero while work remains.
Resolve those paths explicitly, stage those resolutions, then use
`npm run worktree -- integrate WO-NNN --continue`. The ignored integration
receipt keeps the original bases, checkpoint and stash across this boundary;
the stash remains while application, conflicts or regeneration are pending.
At a completed application it drops only its named stash through the
identity-checked stash-drop helper and records `stashDropped`; sibling stash
identities and recovery checkpoints survive. If application was interrupted at stage
`applying`, inspect and complete the application, stage resolved content, and
use `worktree integrate WO-NNN --continue --stash-applied`; this attestation
still checks conflicts, restored untracked files and upstream ancestry. The
stash-drop helper publishes a whole recovery snapshot atomically before changing
the ref and reflog. A stopped helper retains its locks and snapshot; its named
remedy requires checking for a live Git process before removing stale locks,
and restoring both the ref and reflog when they disagree. A clean-tree continuation adopts only
the stash named for this integration and its original base; ambiguous matches
require explicit inspection. The helper commits a resolved divergent merge
before applying the stash, retaining uncommitted work for the current role. An authored
conflict delays generation, and a reviewed branch's stash application, until that continuation.
Generated fragments in mixed documents are re-merged separately from their
authored content. The follow-up register unions entries by id and retains
compatible history prefixes; divergent histories for one id need authored
resolution, because renumbering source revisions would change past meaning.

The helper invokes existing build, harness, index, meta, release-preparation
and publication-lock producers. Console expected outputs are regenerated when
their inputs changed, preserving the authored fixture manifest's selection.
After a completed generation it prints two lists. Affected by main's merge
names the launchpad machinery suites whose declared sources main's change
touched, from the old head to the main commit taken in, and nothing to run:
main gated that change, and the integration's harness, publication and
release-surface checks run in the structural phase of the document gate
every order owes. Owed by this order is the order's closeout selection,
spelled for the target worktree of a target order
([WO-243-D007](../evidence/WO-243/decisions.md#wo-243-d007--the-integrate-helpers-two-lists)).
It writes a dated draft integration decision naming both bases and resolved
paths. The reviewer completes carried-forward claims, checks component-version
collisions and evidence-edition changes, runs the checks the helper prints
as owed, and reviews the helper-recorded merge commit. The helper runs no product gate and records no
repair, verification or acceptance event. A new base is not itself a finding.

The integrating final review runs this list and nothing else counts as a
finding: preserve the branch's work and intake; merge main; regenerate the
harness bundle and manifest, the work-order index, `npm run meta` and the
publication locks; union the follow-up register by entry id; retime an
unpublished release under its recorded classification with a dated decision
record (a version collision is bookkeeping); run the checks the order owes,
its closeout selection, on the integrated tree; and record both bases and the
carried-forward claims in the final report. A step this list does not name
is the reopening observation for this rule [R1 replan pass, 2026-09-16](../planning/passes/r1-replan-2026-09-16.md).
`npm run worktree -- integrate WO-NNN` runs the list's mechanical steps and
prints what main's merge affected apart from what the order owes; the list
remains its definition. A final review
records a merge blocker only with the command and line that enforces it; a
sentence nothing checks is a documented condition, not a gate
[vision-into-use pass, 2026-09-17](../planning/passes/vision-into-use-2026-09-17.md).

A target's repository merges by its team's method, and merged means the
reviewed change is in its base ([decision](../evidence/WO-276/decisions.md#wo-276-d087--part-m-as-built-a-target-order-closes-when-its-base-holds-the-reviewed-change-by-ancestry-a-squash-or-a-rebase-or-under-a-commit-named-for-it-the-instance-lists-its-authors-and-the-drive-settles-a-targets-own-release)). The launchpad's own
merge keeps its rule: a merge commit, judged by ancestry and by the order's
pass at the base. For the target, `scripts/lib/merged-change.mjs` answers
from Git alone, with no forge: the branch is an ancestor of the fetched
base; or one commit of the base since the two diverged has the patch
identity of the branch's whole change (a squash); or each of the branch's
commits that is not itself a merge has a commit of equal patch identity
there (a rebase), where no merge of the branch carries a change of its own.
Git's patch identity ignores whitespace and line numbers, so it only finds
the commits that may carry the change, and one counts where it is the change
exactly: it touches the same files and, for each, joins the same blobs under
the same modes, or, where the base had changed the file since the branch
left it, holds the branch's change merged cleanly into the base's file
(`git merge-file` over the three blobs) and nothing else. Where a hunk
sits is therefore part of the answer: another person's identical edit at
another of several identical places has the identity and is refused
([decision](../evidence/WO-276/decisions.md#wo-276-d089--part-n-begins-on-checkpoint-41-and-the-twenty-fifth-critics-three-points-a-base-commit-counts-only-where-it-is-the-branchs-change-exactly-the-uses-left-are-tracked-beside-the-hours-and-a-held-note-stays-held)). The close
records what it found on the target cleanup row (`merged`: by what, the
base commits matched and the count of base commits read) and prints it; a
refusal prints the count too. A change the base holds under another patch
matches nothing, and the close refuses with the source retained, naming
`--merged-as <commit>`. The named commit must be one the clone holds by
that id, in the fetched base, after the point where the branch left it, and
must change a path the reviewed change touches; its subject is printed, no
patch of the base is read, and the person naming it takes the judgment that
it carries the change. A launchpad order takes no `--merged-as` and is
refused before the close fetches. The hook admits the flag after the close
helper's mode, and the command the close prints or records to run again
carries a name the close accepted or had not yet judged, never one it
refused. A patch read past the read limit, the base's or the branch's own,
matches nothing and says so, and the named commit remains the route.

## Operator recovery controls

No session asks the operator to run a kit command for a writer state the kit
can judge itself. A holder whose row in the process table is a zombie (state
`Z`, `<defunct>`) is dead, as an exited one is: its reservation is stale,
`writer --show` reads it `alive: false`, the next guarded call reclaims it with
a record, and a drive treats it as no conflict, since the phase worker's entry
reclaims it ([decision](../evidence/WO-254/decisions.md#wo-254-d005--a-zombie-is-dead-the-process-tables-state-column-decides),
[drive](../evidence/WO-254/decisions.md#wo-254-d016--adjacent-a-drive-treats-a-dead-writer-as-no-conflict-and-stops-asking-for-operator-override)).
The refusal's own remedy runs where the refusal is read: from the refused
session, `node scripts/harness.mjs writer --show` runs, and
`node scripts/harness.mjs writer --release` runs when the holder is dead or a
zombie and retires its reservation without `--force`, each as that exact
command with no pipe, redirect or other command beside it; forcing a live
holder's release stays the operator's, from an operator terminal
([decision](../evidence/WO-254/decisions.md#wo-254-d006--the-refusals-own-remedy-runs-where-the-refusal-is-read-by-exact-argv)).
A dispatch that stops lets its writer go. A Codex release close whose
publishing attempt stops before completing releases the session's reservation
and journals the stop, and its retry reserves again before it fetches,
fast-forwards or rebuilds main, so a session that took main meanwhile refuses
it with main untouched; with no built runtime that can reserve, the
reservation files decide, and any reservation that is not this session's
refuses the retry the same way
([decision](../evidence/WO-254/decisions.md#wo-254-d027--a-codex-close-retry-holds-its-writer-before-it-moves-main-round-1-c-f1-d-f1-k-f2),
[round 2](../evidence/WO-254/decisions.md#wo-254-d039--a-close-retry-with-no-runtime-that-can-reserve-judges-the-reservation-files-before-main-moves-round-2-c-f1-d-f1-k-f1));
a Codex turn that stops without asking to continue releases the session's
reservation and the next prompt of its outstanding dispatch reserves it again,
once the session's prompt hook is observed
([decision](../evidence/WO-254/decisions.md#wo-254-d007--a-stopped-dispatch-lets-go-the-release-closes-command-and-a-stopped-codex-turn)).
A worktree start the host denies leaves nothing behind: it probes that the
host admits writes where the worktree will stand before creating anything,
and a step denied after creation, including a denial the bootstrap reports
on either output stream and a spawn of the activation the host refuses, is
undone by the same command. It puts back the records it carried out of
main, removes each worktree and branch it created, a registered target's
pair included, and records the denial in
`docs/control/local/worktree-start-denials.jsonl` with any step it could not
undo; a worktree whose carried record could not be put back is kept, and a
retry of a pending target start keeps what its earlier attempt made
([decision](../evidence/WO-254/decisions.md#wo-254-d008--a-denied-activation-leaves-nothing-behind),
[round 1](../evidence/WO-254/decisions.md#wo-254-d031--a-denied-start-undoes-itself-for-a-registered-target-too-sees-the-bootstraps-denial-and-its-undo-never-hides-the-denial-round-1-c-f2-c-f5-d-f3),
[round 2](../evidence/WO-254/decisions.md#wo-254-d040--a-refused-activation-spawn-and-a-bootstraps-standard-output-reach-the-denial-judgment-the-undos-own-log-path-cannot-hide-the-denial-round-2-c-f2-c-f4-d-f2)).
When only the operator can clear a block, the session states it and the one
line that clears it in a single message and ends its turn (§Discipline).

Cleanup is owned by the workflow, not handed to the operator. `worktree start`
creates the worktree without running a prune census. `plan start` applies the
owned-resource prune as a bounded step under `prune.startBudgetMs` and prints
its report by kind, class, count and bytes, or the read-only census while a
gate holds the host lanes; a prune its budget stopped prints
`removed N; remaining M; resume with node scripts/harness.mjs prune --apply`
and the pass goes on. Kit update preview prints a read-only census.
`harness prune --apply` remains the explicit recovery route and the resume of
a bounded prune: it sets no budget and finishes what one left, with fresh
ownership checks under the host lane lock; a live gate is named and retained. A host denial is recorded and cleanup stays on the
release close's retry path. No command changes host permissions to gain access.
A role that needs expired or retained roots removed runs `harness prune
--apply` itself under host permissions and records the receipt; it hands
the printed command to the operator only after a recorded host denial of
it, the fallback the release-close text keeps for its publish. Every role
root states that rule (the operator's item 5 of 2026-11-01;
[decision](../evidence/WO-252/decisions.md#wo-252-d009)). The router, which
writes nothing and whose boundary refuses the command, says instead that it
runs no prune and that the phase session it launches runs it under the same
rule ([decision](../evidence/WO-252/decisions.md#wo-252-d020)).

`analysis:` interrupts the current routine and opens operator-directed diagnosis.
The agent explains the observed state, constraints and next options, and awaits
direction before resuming the interrupted routine. Treat the Westworld analogy
as this interaction shape. Preserve pending work. Diagnostic access cannot
depend on a valid worktree, lifecycle, runtime, version observation or gate.

`operator override:` opens an explicit recovery session in which DotLn's hooks
do not veto the operator's instructions or the tools needed to carry them out.
It precedes runtime imports and repository-state checks. The mode is scoped to
the session and continues until `operator override: off`; a new session does
not inherit it. `analysis:` also suspends hook enforcement so diagnosis cannot
be locked behind a broken command classifier. The phrase itself authorizes
diagnosis; subsequent operator instructions determine any repair effects.
Neither command performs a lifecycle dispatch or claims a check passed.
The agent still acts within the actual operator request and the host's tool
permissions. These controls must be present in Claude's generated entry code
and Codex's shared instructions, with a dependency-free local adapter.

While either control is on, Claude's observers and Stop hook judge nothing
and still journal each call's start, its end and the turn's end, and the
session hook a session's start. A message typed during the turn therefore
reaches the session at its next call, joined to the control's own answer. A
runtime that cannot load or fails its pins leaves that answer as it is
([decision](../evidence/WO-344/decisions.md#wo-344-d044--a-call-under-a-recovery-control-journals-and-hands-over "Core evidence")).
The prompt hooks of Claude and Codex also journal a lifecycle phrase typed
under a control, so it still continues a dispatch stopped at its bound once
the session runs its command. In a session started inside a target's worktree
the prompt hook records the controls alone, and the session records the
operator's words with `accept-overrun`
([decision](../evidence/WO-345/decisions.md#wo-345-d015--codexs-hook-journals-a-prompt-typed-under-a-recovery-control "Core evidence")).

The override is the operator's last resort for pushing something through
whatever state the repository is in, and no refusal names it as its route.
Every stop is a row of the table of stops
(`packages/skeleton/src/stops.mjs`), with an id and a class. A stop that a
hook, a gate task or a bound's own admission holds has a level, which one
line of the root's `stops` section sets
([docs/KIT.md §Stops](../KIT.md#stops)), unless it keeps a switch of its
own or is set in a file of its own. Four keep a switch: desktop control and
plan-first, which a hook holds, and the starter update's request and the
kit update's instance actions, which their commands hold. Two are set in a
file: the refuse class of the private terms list, and the time limits.
What a lifecycle command declines is a row too, with no level and with its
way forward. A refusal that remains names its
stop and that line, and where the line is written when the refusal covers
the configuration file itself, as a planning branch's does. A stop's level
is its owner's to change, and a session changes one only when its owner
asks for it in that session. Both controls reach a registered target
worktree's guards: its bundle holds one prompt hook, which records them for
the session and imports nothing of the runtime, and each guard reads them
ahead of every runtime import, as the launchpad's hooks do
([the table](../evidence/WO-287/decisions.md#wo-287-d005--part-a-the-table-of-stops-as-built-its-rows-their-classes-and-what-has-no-line),
[the hooks](../evidence/WO-287/decisions.md#wo-287-d006--part-a-what-a-hook-answers-at-each-level-in-the-launchpad-and-in-a-target-worktree)).

**Candidate — immediate working-state recovery.** Operator override must be
able to restore a usable working repository despite DotLn holds, locks,
incomplete setup or damaged operational state. Recovery may use a dedicated
script or an operator-directed ad hoc repair; no healthy harness or approval
from the broken gate may be a prerequisite. Preserve source, intake and prior
evidence, record the operator's disposition and the old state, and expose which
requirements were bypassed. An operator-authorized working state is distinct
from measured passing verification. General lifecycle reconstruction and live
process handling remain planning choices; the recovery event shape is closed
by the routes below [[off-ramps pass](../planning/passes/off-ramps-5s-entropy-2026-09-25.md)
§3–§4, 2026-09-25]. The unconditional entry commands are WO-131 scope; this
general helper is a preserved requirement, not a claim of implemented recovery
for every corrupt repository. Source and review duties: [WO-131 ideation receipt](../evidence/WO-131/ideation.md).

Plan-first adds two events within `active`, without a new phase.
`plan-proposed WO-NNN <actor-flags>` records the base commit, complete candidate
diff digest and all three document digests, validating their revision markers.
`plan-approved WO-NNN --capture <path> --capture-hash sha256:<digest>
<actor-flags>` uses the same ignored capture contract as the recovery routes and
binds the exact proposal ordinal. The recording actor infers approval from the
operator's words; the command validates provenance and freshness, not natural
language intent. A new proposal supersedes approval. The observed write hook,
candidate apply helper and implementation readiness share one freshness check;
Codex direct tool writes remain a role duty under host permissions. These events
are not waivers or permission to weaken the clean-room floor.

The executor captures and paraphrases approval before recording it. When that
entry changes only the conversation and revision markers, the executor verifies
that the complete candidate diff and substantive plan and proposal are
byte-identical to the reviewed version, refreshes `PlanProposed`, then records
the same approval. A substantive change requires another approval. Application
completion is reported outside the bound conversation; a later operator entry
invalidates approval normally
([WO-242-D013](../evidence/WO-242/decisions.md#wo-242-d013)).

Each of the eight routes below is a `resume` command that appends its typed
event with the actor attestation and a recovery checkpoint (except the closed-order
pending routes below), refuses outside its legal phases with
those phases and the lifecycle's legal commands, and projects in `status --json`
(`legalOffRamps`, `waivedCriteria`, `withdrawal`, `corrections`,
`overrideRecords`, `boundAcceptances`, `defectiveCriteria`,
`retractedOffRamps`, `reopenedHandoffs`), `current.md` and the work-order index
[[WO-158](../work-orders/WO-158-lifecycle-off-ramps.md), 2026-09-25;
[WO-249](../work-orders/WO-249-criteria-judge-the-product.md), 2026-11-02]. The
fold validates each event's shape; the route judges its legality.

- `npm run resume -- accept-overrun <wallClockMs|completeRuns|subagentCap> --ceiling <value|unlimited> --reason <text> --capture <path> --capture-hash sha256:<digest> <actor-flags>`
  records these three dispatch metrics in `DispatchBoundAccepted` in
  `active`, `needs-fix`, `repairing`,
  `verifying` or `final-review`. It extends only that order's current activation
  and phase attempt; `needs-fix` names the upcoming repair. Completion of that
  phase expires its extension; the event stays in the intervention history. A ceiling must exceed the
  configured/previously accepted ceiling and any observed current value. A null
  bound needs no extension. The capture follows the ignored, untracked,
  digest-checked operator-capture contract below. The current agent, including
  the order's executor, records the operator's authorization with its actual
  actor attestation and recording-session role. These three metrics preserve
  the phase, criteria and verdict. `status --json` projects `boundAcceptances` and the
  route under `legalOffRamps`.

  For an order at its failed-judgment ceiling, use
  `npm run resume -- accept-overrun failedJudgments --ceiling <n|unlimited> --reason <text> --capture <path> --capture-hash sha256:<digest> <actor-flags>`.
  With the owner's captured authorization, record an absolute ceiling above
  the count in status. For example, a count of 16 needs a ceiling of 17 to
  admit one more failed judgment. The acceptance names the judgment it
  answers and lasts for this activation. Answering the current hold returns
  the order to `needs-fix`. At the advisory level, raising the ceiling lets
  a stopped drive resume. A held order also offers `waive`, `withdraw`,
  `correct` and `override-record`. [WO-293-D004](../evidence/WO-293/decisions.md#wo-293-d004--one-completion-owns-the-count-the-returned-items-and-any-hold "Core evidence")

  After a recorded stop, the phase's lifecycle phrase sent again is an
  acceptance too. `next`, `fix`, `verify` and `final-review` then go on
  instead of refusing when three things are on record:

  - a stop at the bound for this attempt, in a journal of the phase's
    sessions;
  - the dispatch's own phrase, sent after that stop, in the journal of the
    session that runs the command, alone or with the worker names and
    direction that a dispatch line may carry;
  - no acceptance since that stop of a metric it names.

  The command appends one `DispatchBoundAccepted` for each metric the stop
  names. Its ceiling is the metric's value plus the phase's base bound. In
  place of a capture the event names the phrase's journal row by session
  key, time and digest. A repair, a verification or a review under way
  records no second request, and `status --json` lists its command among the
  legal next actions only while the stop waits.

  Nothing else continues a stopped dispatch. One reader,
  `harnessPromptIntent`, says for the dispatch and for the journal where the
  phrase ends, so a journal names every phrase a dispatch takes and no other
  line ([WO-345-D014](../evidence/WO-345/decisions.md#wo-345-d014--one-reader-names-the-phrase-for-the-dispatch-and-for-every-journal "Core evidence")).
  The prompt hook journals the phrase ahead of its command, so a phrase that
  met the refusal precedes the stop it caused, and a session that runs the
  command again is refused. A session with a driven context holds the
  driver's phrase. A Codex thread with no order yet journals the phrase on
  its prompt marker; where the project's prompt hook does not run, the
  session records the operator's words with this route
  ([WO-345-D003](../evidence/WO-345/decisions.md#wo-345-d003--the-hook-journals-the-phrase-before-the-command-it-asks-for "Core evidence")).

  Authorization comes from the operator's meaning in the conversation, with
  no required wording, command or prefix. "Continue", "go", "whatever" and
  "please proceed" can each authorize the pending continuation when context
  makes that intent clear; they are examples, never an allowlist. Preserve
  the operator's actual words and enough context to identify the pending
  action in ignored intake, then record the needed finite ceiling and its
  rationale. The operator may authorize a run for as long as needed at the
  start, or later, without waiting for a stop. Before launching the run,
  record `--ceiling unlimited` for both `wallClockMs` and `completeRuns` using
  that capture. An explicit null acceptance ceiling lifts that metric until
  this phase completes, without resetting timing or counters or changing
  task deadlines. Other phases and orders keep their own policy. Silence
  and an agent's own wish to proceed are not authorization.
  `subagentCap` is the third metric, for an operator who authorizes more
  workers for one dispatch. Its base is the top-level `subagentCap` of
  `docs/control/budgets.json`, never a role's row, and its ceiling is a whole
  number or `unlimited`. The hook that admits a subagent, the usage readback,
  the review helper's own count and a driven session's ceiling read the cap
  accepted since that dispatch's phase began; another order's dispatch reads
  the file's value, the dispatch's wall-clock and complete-run standing read
  as they did before the acceptance, and where the accepted cap cannot be
  read the file's value stands. No session edits the budgets file for one
  order ([WO-276-D016](../evidence/WO-276/decisions.md#wo-276-d016--a-cap-accepted-for-one-dispatch-is-read-by-every-counter-of-that-dispatch-step-a11)).
  The agent runs the command in the current session, keeps its writer and
  continues; no session exit, writer release, separate operator terminal or
  manual operator script is needed. If the command fails, the agent diagnoses
  and repairs it here. Never relabel the agent as a human. Criterion waivers
  retain their separate own-executor exclusion below.

  Every role dispatch reads wall-clock and complete-run ceilings from
  `docs/control/budgets.json`; missing keys and null disable a ceiling. The
  `local-median` policy for implementation, repair, verification and final
  review derives the greater of four times each consumer's own completed
  phase median and 8 h 0 min. No local history uses 8 h 0 min. The original
  dispatch start is the history cutoff, so a running bound does not drift.
  The wall-clock ceiling bounds worked time: the time since the dispatch
  began less every idle gap in the journals of the phase's sessions, read
  together. A gap is idle, whatever row begins it, when it is longer than the
  idle interval (ten minutes, `IDLE_INTERVAL_MS`) and no tool call's start row
  and end row lie on either side of it. So the operator's wait is idle where a
  helper's end follows the turn's, and so is a pause the host makes inside a
  turn ([WO-345-D002](../evidence/WO-345/decisions.md#wo-345-d002--a-gap-is-idle-whatever-row-begins-it "Core evidence")).
  A tool row names its call, so the two pair exactly, and rows written before
  that pair by tool. A worker's rows name the worker, by a digest
  ([WO-345-D011](../evidence/WO-345/decisions.md#wo-345-d011--a-workers-rows-name-the-worker-so-its-call-ends-by-its-own-next-step-or-end "Core evidence")). A call with
  no end row counts from its start until a later row of its session shows that
  it is over: the session starting anew, its thread's next step or its
  thread's end, which is the turn's end or, for a worker's call, that
  worker's. A refused call counts for nothing, and in a gap that begins at a
  turn's end a start row alone proves nothing, so a call still running there
  counts once its end row is written. The host writes no row when a call is
  cancelled, interrupted or dies with its session, so a wait directly after
  one reads as worked ([WO-345-D010](../evidence/WO-345/decisions.md#wo-345-d010--round-3-judged-a-call-with-no-end-row-counts-until-a-row-shows-that-it-is-over "Core evidence")).
  A gap that begins at a row of a session whose journal shows no tool call is
  worked too, so a phase whose host journals none reads elapsed time.
  The standing reports the elapsed time since the dispatch beside the worked
  time. A dispatch whose line names no work order, such as a planning pass,
  starts at its own session: it takes neither a start nor a complete run from
  an earlier session on the same line, while an order's phase dispatched
  again in a new session keeps its earliest start
  ([decision](../evidence/WO-276/decisions.md#wo-276-d102--the-attack-on-steps-p1-and-p6-six-findings-tool-rows-name-their-call-so-a-calls-rows-pair-exactly-a-host-that-journals-no-tool-call-reads-elapsed-time-and-a-dispatch-names-an-order-by-its-line)).
  Exports carry this policy, never DotLn's numeric measurements. Explicit
  numeric budgets, null (disabled) and phase acceptances remain authoritative.
  The executor's `repair` object selects repair ceilings for `resume: fix`.
  `node scripts/harness.mjs usage <session>` prints the standing; Claude's Stop
  hook adds it at each turn end. Complete gates, bounded probes and same-phase
  lifecycle redispatch refuse at an exhausted ceiling, naming the operator's
  two ways to continue and `analysis:` after them. Claude also refuses the
  corresponding tool starts
  and worker launches; Codex and Copilot share the in-process checks. Lifecycle
  reads, listing and focused `--only` reproductions remain available. No watcher
  process judges progress or changes lifecycle state. A missing journal leaves
  the bound unset. A malformed present consumption record is unavailable evidence:
  the gate names unavailable standing and diagnosis, the wrapper and lifecycle
  return the read error, and Claude reports an advisory while retaining its other
  judgments. Dispatch entry still records the role, intent and order and keeps
  the role's grants; a damaged journal makes its anchor unavailable, with the
  journal path in the diagnostic. Reads and focused reproductions remain admitted.
  Usage still prints its observation and host session readback beside
  `dispatch standing: unavailable (<named read error>)`; a standing error does
  not remove the usage output or change its successful exit status.
  Once history is repaired, the next standing read rescans it and uses the earliest
  recorded anchor in its original phase attempt, or its own recorded start when
  no earlier anchor remains. This also holds after completion and reactivation,
  without resetting time or runs or rewriting the journal.
  No surface computes standing from a fresh anchor, zero consumption or an exceeded
  verdict from that error (WO-234 D013, D018). The meter records stops, acceptances and
  the next same-order event with its delay for planning.
- `npm run resume -- accept-overrun subagentCap --planning --ceiling <value|unlimited> --reason <text> --capture <path> --capture-hash sha256:<digest> <actor-flags>`
  records the owner's grant in the original planning dispatch journal.
  It requires an open pass and an attributed owner message in the attached
  planner session. It selects no work order. See the
  [planning pass instructions](#operator-opened-planning-pass).

- `npm run resume -- waive <criterion> --reason <text> --capture <path> --capture-hash sha256:<digest> <actor-flags>`
  appends `CriterionWaived` in `verifying`, `needs-fix`, `held`, `repairing`,
  `verified` or `final-review`. The capture is an ignored, untracked file under
  the intake root holding the operator's words, checked against the stated
  SHA-256 (the `plan override --capture` shape); the criterion must be one
  the order's acceptance criteria number. The order's executor is refused:
  any session variable of the command (`CODEX_THREAD_ID`,
  `COPILOT_AGENT_SESSION_ID`, `CLAUDE_CODE_SESSION_ID`, `CLAUDE_SESSION_ID`)
  naming an executor journal for the order, or a live writer reservation held
  by one, which the command's environment cannot rename. The event records
  the recording session's role and whether the capture file was created
  during that session. A waiver changes no phase and neither passes nor
  fails a criterion: a judgment's record judges it
  `{"id": "<id>", "judgment": "waived", "ordinal": <ordinal>}`, and
  `verification-result` and `final-review-result` refuse a pass over a
  criterion judged `unmet` with neither a waiver nor a defect record, a
  waiver the log lacks or a retraction undid, and an `unmet` entry that
  omits the waiver the log holds. A waiver is recorded only from the
  operator's words asking for that criterion's waiver, and a criterion holds
  one record, so a criterion recorded defective takes no waiver until
  `retract` undoes that record (WO-249).
- `defect <criterion> --class <class> --evidence <text> <actor-flags>`
  appends `CriterionDefectRecorded` in `verifying` or `final-review`: the
  verifier's or the final reviewer's record that a criterion no candidate can
  meet as written is defective in one of five closed classes, the screens of
  §Operator-opened planning pass. `bookkeeping`: its subject is a count,
  ceiling, cost, duration or token figure rather than a behavior.
  `later-phase`: it asks for a judgment the kit makes at final review or
  release close, or reads `HEAD` or a commit range before the final review's
  commit. `absent-input`: the data it reads does not exist at the base and no
  step creates it. `host-behavior`: it needs a behavior of a host, service or
  operator account the order cannot produce and names no fallback. A
  criterion whose own command is met in one run and unmet in another on one
  tree, with the same inputs and limits, is of this class where what
  differed is what a model or a host did in a live session: no candidate
  can make that verdict hold, whatever some of its runs showed. A verdict
  that differs because a file of the tree differed, a document included,
  is no such case
  ([the pass of 2026-12-06](../planning/passes/orders-end-on-what-the-tree-shows-2026-12-06.md#why-wo-342-did-not-end)).
  `contradiction`: it cannot hold together with another criterion or a
  non-goal. The event carries the class, the evidence and the SHA-256 of the
  criterion's text as the order's numbered list declares it, so an amended
  criterion takes a fresh record, which replaces the earlier one; a record for
  the same text is refused, and so is one for text whose record the operator
  retracted, until the criterion is amended. A waived criterion takes no
  defect record. The order's executor is refused by the waiver's
  rule: it records the criterion unmet, with its class named for the verifier
  in the entry's evidence, and asks the operator nothing. The record neither
  passes nor fails a criterion: a judgment's record judges it
  `{"id": "<id>", "judgment": "defective", "class": "<class>", "ordinal": <ordinal>}`
  and states the judge's own evidence for the class in the entry's
  `evidence`. A pass must judge every standing record of a criterion the
  order still declares, as `defective` or as `met`, which stands over it; a
  criterion a planning pass struck is judged by no record. The entry is
  refused when the log holds no standing record at that ordinal, its class
  differs, a retraction undid it, its evidence holds no words, or the
  criterion's current text no longer hashes to it. A plain `unmet` entry
  over a standing record is refused except in a fail whose blocking
  finding's ground names the criterion: a judge who finds it judgeable
  disputes the record in the judgment, and the repair follows. No operator
  confirmation precedes the
  order going on: for a launchpad order in a repository with a process meter,
  `release prepare` writes one line per defective or waived criterion above
  the stored pull-request body's process table, which the operator, who
  merges every pull request by hand, reads before the merge. A record made
  after preparation would leave the lines stale, and preparation refuses once
  the order closes, so `final-review-result pass` refuses a stored body whose
  lines differ from the record while preparation can still rewrite them, and
  `worktree publish` refuses one changed after the pass. A target order's
  records publication body carries the same lines, written by the reviewer by
  hand as its last block since preparation writes nothing for a target order,
  and `worktree publish` refuses one without them, printing the lines; an
  unmetered repository's body names none. `plan failures` counts the
  records by class, leaving out a record
  the operator retracted, while the plan start block carries the off-ramp
  counts by kind and leaves the class breakdown to `plan failures`.
- `retract <ordinal> --reason <text> --capture <path> --capture-hash sha256:<digest> <actor-flags>`
  appends `OffRampRetracted` in `verifying`, `verified`, `needs-fix`,
  `final-review` or `closed` for a standing `CriterionWaived` or
  `CriterionDefectRecorded` ordinal of the current activation; another
  event kind, an earlier activation's record, a record already retracted or
  replaced, and the order's executor are refused. The capture holds the
  operator's words. In an open phase the retraction changes no phase, and a
  report judges the criterion without the record. In `closed` it reads the
  pull request's merge state as release close does, after fetching origin's
  main: merged means the order's branch is an ancestor of `origin/main` and
  `origin/main`'s record holds its passing final review, and for a target
  order that its target branch is merged too. Unmerged, it is recorded in the
  order's worktree, which a run from main names, and returns the order to
  `needs-fix` with
  the retraction as its failure source (`retraction-<ordinal>`, whose capture
  the repair briefing names), and release close refuses an order whose
  retraction is newer than its latest passing final review, read from the
  merged record and from the order's registered worktree, where the record
  stays when a branch merges without its repair, and judged against
  `origin/main`'s latest pass, so a repair that passed in the worktree
  answers it only once merged: a repair, a fresh verification and a fresh
  final review precede the merge and the close. Merged, the
  branch cannot be repaired in place: the command runs from main, where the
  record waits in the ignored pending lane with closed-order override
  records until the next `worktree start` carries it into the reviewed
  record; it changes no phase and leaves the follow-up to a planning pass,
  which reads it in `plan failures`. A second pending retraction of the same
  record is refused, and so is one a worktree start already carried into a
  registered worktree's record, until that branch merges, or one the order's
  own worktree recorded before a merge that left it unrepaired, which the
  repair there answers, or, once that repair has passed, merging its branch. A
  fetch that fails
  refuses, because an
  unseen merge cannot be told from an open pull request, and a released
  order (its release close recorded or its tag published) takes no
  retraction.
- `reopen-handoff --reason <text> --capture <path> --capture-hash sha256:<digest> <actor-flags>`
  appends `HandoffReopened` in `ready-to-verify`, where no verification of
  the handoff has been requested, and returns the order to the phase its
  handoff left: `active` after `implementation-ready`, `repairing` after
  `repair-complete`. It clears the recorded unmet criteria, the next
  completion ends with a record of its own, the next `handoff-<n>.json`, and
  that phase's timing restarts at the reopening. It is the operator's act
  through a capture, as a waiver is: the operator widened the order after its
  handoff, and the accepted record is not edited in place.
- `withdraw --disposition failed|superseded|abandoned --reason <text> --capture <path> --capture-hash sha256:<digest> <actor-flags>`
  appends `WorkOrderWithdrawn` from any phase but `closed` and `withdrawn`
  (from `none` for an allocated order, and for an order that was filed and
  never activated: one file under the work-orders root and no event, named
  with `--work-order` or by its own branch, whose withdrawal is then its
  first event and names that file and the registered repository the file
  declares, as an activation would have bound it, so the index reads a
  target order withdrawn this way ([WO-276-D131](../evidence/WO-276/decisions.md#wo-276-d131--the-repair-of-ver-002-ten-findings-in-code-each-closed-as-the-class-it-names));
  [WO-276-D109](../evidence/WO-276/decisions.md#wo-276-d109--part-r-opens-on-checkpoint-50-the-sites-that-compare-an-orders-number-with-one-of-cores-the-readers-of-what-the-part-moves-and-the-two-gates), [WO-276-D112](../evidence/WO-276/decisions.md#wo-276-d112--part-r-as-built-the-predicate-at-ten-sites-a-withdrawal-as-an-orders-first-event-a-register-judged-as-it-is-left-a-known-issue-disposed-the-preflight-advisory-and-the-re-task-and-capture-rules)) and records the authority's
  SHA-256 and the digests of its existing reactivation notes. Phase
  `withdrawn` claims no success and is terminal: its one legal action is
  `npm run resume -- activate <id> <path>` in place, which requires a changed
  authority carrying a new `**Reactivation (YYYY-MM-DD):**` note dated on or
  after the withdrawal, on a calendar date (VER-001 F1 reactivated with
  `9999-99-99`; the digit shape alone is not a date). A withdrawn order is settled like a closed one: it is not open,
  carries no completion, gate-attribution, meta or resident-binding duty, is
  listed unchecked in the proposed order and under the Withdrawn section of
  the index's history page with its disposition, and
  the sequence topology check skips edges to it. A typed dependency on it is
  `unmet` with `detail: withdrawn`, because it never closes as filed. The v2
  control beacon has no withdrawn phase, so the order's previous beacon ages
  to stale.
- `correct <ordinal|report-path> --set <field>=<value> [--set ...] --reason <text> <actor-flags>`
  appends `RecordCorrected` for `model`, `effort`, `source`, `harnessVersion`,
  `reportPath`, `checkpointRef` or `checkpointSha` of an event in the current
  activation. A verdict is never corrected (a later `VER-NNN` or a failing
  final review is its route) and no report byte changes. A recorded result
  carries `reportHash`, the SHA-256 of the report it judged; a report path
  moves only on a recorded result, only to a normalized path of the same
  report id, and only to a file holding those bytes (for a result recorded
  before digests, the bytes at its current path), so a verdict never rests on
  another report (VER-001 F2 rebound a pass to a different `VER-001.md`).
  The correction records the digest it checked. A correction never records
  `claude-session-readback`: only the session that appended the event read
  its `CLAUDE_EFFORT`, so an effort correction on such an event also sets
  `source operator-attested`; `ultra` spellings correct to `xhigh`. The fold
  projects the corrected attestation with `correctedBy`, and a report path
  names the event whose corrected path it is. A completion whose effort disagrees with a readable
  `CLAUDE_EFFORT` is refused with the readback value
  ([WO-157-D027](../evidence/WO-157/decisions.md#wo-157-d027)); an absent
  readback refuses nothing.
- `override-record --bypassed <items> --effects <items> --reason <text> [--capture <path> --capture-hash sha256:<digest>] <actor-flags>`
  appends `OperatorOverrideRecorded` in any open phase. For a closed order,
  run it from the main control-plane checkout: it writes the event to the
  ignored `local/pending-overrides/` directory under main's configured control
  root, leaving tracked control and projections unchanged. A linked checkout
  refuses before writing and prints the command to run from main; a supplied
  capture must also exist at its ignored intake path in main with the same hash.
  The next `worktree start` appends each validated record to its original closed
  order's control segment in the new worktree and regenerates the projection
  there. It removes only unchanged carried records after that refresh.
  A malformed or unreadable pending lane stays in place with a named advisory,
  and start proceeds ([WO-219-D050](../evidence/WO-219/decisions.md#wo-219-d050)).
  Claude's session hook uses the same command for an open or closed selected
  order at `operator override: off`, with
  `--bypassed dotln-hook-enforcement --effects unobserved` and a capture of
  the operator's own prompts during the override, retained in the
  session-local operator-control state. Each capture is created exclusively;
  a second exit in the same second takes the next numbered name, so every
  record keeps naming the words whose digest it stored (VER-001 F3). At a closed selected order the hook's receipt names the pending record and that the next `worktree start` carries it, and it directs the role to record what the override changed with a further `override-record` from main, never in that order's decisions ([WO-219-D081](../evidence/WO-219/decisions.md#wo-219-d081--repair-the-closed-order-hook-receipt-and-effects-route-at-final-review)). When the pinned runtime cannot load,
  or a live gate or another writer refuses it, the hook prints the exact
  command and the role's completion carries the duty; for a withdrawn or
  unselected order the override and what it changed go to the order's decisions
  instead. Codex's `node scripts/operator-control.mjs off` prints the same
  route advice, including the main-checkout and capture prerequisites for a
  closed order. The record is never a precondition for
  entering or leaving override.

`npm run resume -- checkpoint` is not one of these routes. It records a
recovery checkpoint of the active order's worktree, tracked and untracked
files alike, as a transition does, prints its ref under
`refs/dotln/checkpoint/` and its commit id with the command that restores its
files, and appends no event, so `status` reads as it did before. A
checkpoint holds every file Git tracks that the working tree still holds,
whatever an ignore rule now says of its path, and every untracked file no
rule matches
([WO-276-D131](../evidence/WO-276/decisions.md#wo-276-d131--the-repair-of-ver-002-ten-findings-in-code-each-closed-as-the-class-it-names)).
Where a tracked file's directory has become a file or a link, the checkpoint
holds what stands there now. A directory that is a repository of its own is
held by that repository's commit and without its files, as Git holds any
nested repository; where a rule ignores such a directory, the files Git
tracks beneath it are kept
([WO-276-D137](../evidence/WO-276/decisions.md#wo-276-d137--the-repair-of-ver-003-the-snapshot-follows-a-tracked-path-whose-place-changed-shape-the-screen-asks-the-source-reader-what-is-source-and-every-reader-with-a-committed-input-is-compared),
[WO-276-D138](../evidence/WO-276/decisions.md#wo-276-d138--the-repairs-combined-review-seven-findings-judged-a-rename-by-case-alone-leaves-one-name-again-and-the-feedback-audits-row-is-compared)).
An order in parts runs it at each part's end
([WO-276-D020](../evidence/WO-276/decisions.md#wo-276-d020--the-checkpoint-action-records-a-recovery-point-and-appends-no-event-step-a16)).

Declined: a verdict-changing correction, one generic exception event, an
override record as a precondition, and rewriting a closed order's existing events.
Whether the operator waives WO-111's criterion 2 or withdraws WO-111 is the
operator's call. See [the WO-158 decisions](../evidence/WO-158/decisions.md).

## Operator-opened ideation mode

The operator may explicitly reopen ideation during work-order execution,
including by expanding the subject of the current work order. A message prefixed
`ideation:` is that dispatch unless the same message says `capture only` or its
equivalent. By default it invokes the complete durable pipeline—capture,
clean-room review, synthesis, ledger append, product-doc write-back, and any
required scope-expansion receipt—not intake persistence alone. Do not make the
operator restate those stages.

The work order becomes context rather than a scope fence during the breakout.
Preserve its existing changes. Complete the breakout and its receipt, then
continue the authorized work through its evidence gate to ready to verify.
The operator does not need to repeat `continue` after each intake. An explicit
pause or capture-only instruction takes precedence; otherwise ideation is part
of the ongoing work, not a new permission boundary. Preserve the legal lifecycle
transitions and independent verification roles.

Interpret the operator's situations and analogies **shape first**, including in
earlier intake. The intended payload is ordinarily a relationship, interaction,
transition, contrast, feedback loop, or felt user experience; factual or
technical identity with the reference is not required. Extract that shape, then
lower it progressively through observable interaction, domain mechanics,
contracts/evidence, and environment-selected technology. Do not discard a useful
shape because the analogy is imperfect, and do not import incidental source
details as architecture. Verify a literal detail only when it becomes
load-bearing, otherwise retain it as operator recollection or leave it open.
This rule does not authorize a bulk reread of intake, a rewrite of older ledger
entries, or reopening an ADR or settled resolution. Apply it to material already
inside the authorized ideation subject; surface a genuine new tension through
the existing decision process.

**Applying a correction.** A correction points at a category [operator
definition, 2026-09-09](../lineage/idea-ledger.md). Two failure modes: sweeping generalization, which
extrapolates beyond what the operator said into adjacent rules or file
changes they never asked for; and over-literal interpretation, which strips
the rule to its exact words and misses obvious members of the same category.
The middle ground is judgment: identify the category the operator is
pointing at, stay inside it, neither widen nor shrink it, ask one focused
question when the boundary is genuinely unclear instead of guessing in
either direction, and pause to ask before any file action that goes beyond
the literal correction. Before
replacing an approach, check the recorded reasons for earlier rejections; neither
repeat a rejected approach nor jump to its opposite without supporting evidence.
For example, a complaint about paragraph-length PR titles calls for useful,
concise titles; an earlier title's word count does not establish a length rule,
and the one-way drift of consecutive titles is itself the defect to prevent
(§Discipline, no ratchet creep).
This is the manual application outside the equipped
[WO-011 feedback host](02-domain-model.md#feedback-compiler-v1).

In ideation mode:

1. Resolve the main control-plane checkout with `git worktree list --porcelain`
   before looking for original intake or choosing a capture destination. A work
   order's relative `docs/intake/` does not contain main's ignored source corpus.
   Capture unedited material in a dated file under `docs/intake/chats/`,
   `docs/intake/notes/`, or `docs/intake/images/` of the current checkout. A
   worktree's capture is staging: the reviewed closeout helper copies it into
   main's ignored intake at removal (WO-044), so no session writes outside its
   worktree for a capture; name the pending reconciliation in the receipt
   [2026-09-30 pass, WO-116 D014](../evidence/WO-116/decisions.md#wo-116-d014--correction-a-capture-aimed-at-the-main-checkout). Intake is local-only and gitignored; preserve fragments, repetition,
   uncertainty, and contradictions.
2. Apply the clean-room boundary before synthesis. If material resembles
   employer code, configuration, identifiers, proprietary API shapes, internal
   services, or managed-work-host details, stop and flag it. Never promote
   suspect material.
3. Synthesis authority is part of a bare `ideation:` dispatch. Rewrite ordinary
   raw material rather than copying it. If the operator instead supplies exact
   public-draft wording, explicitly directs it to be filed as written, and uses
   intake only as a compaction-safe mirror, preserve that authorship and record
   the direct-filing provenance on the committed surface. Never infer this
   exception from polished wording or a filename, and apply the same clean-room
   screen before filing. Append each significant idea to
   `docs/lineage/idea-ledger.md` with lifecycle status and provenance; never
   rewrite an older ledger entry. Only an explicit capture-only instruction
   stops after raw intake.
4. Promote only durable product understanding into the relevant `docs/product/`
   document, and update an ADR only through its permitted amendment mechanism.
   Preserve speculative ideas as `raw` or `preserved` instead of forcing
   premature architecture.
5. Treat tensions with settled resolutions in `docs/lineage/resolutions.md` as tensions to surface, not license
   to silently overwrite them. A real challenge based on new evidence becomes a
   decision-record proposal.
6. Keep pre-existing implementation changes intact and distinguish them from
   ideation artifacts. Finish any required breakout receipt before resuming
   coding, verification, or work-order closeout, then continue the active work
   to its ready-to-verify handoff unless the operator explicitly paused it.

These steps are the current manual projection of the Clean Room active described
in `05-pattern-library.md`. Bare `ideation:` uses the repository's saved public
destination loadout: the locked employer/secret floor, Shape-First Synthesis,
public vocabulary, provenance, and breakout review. Explicit operator-authored
ready-to-file text replaces the transformation strategy with Direct Draft
Fidelity; it does not remove any guard. Additional context or assurance supports
may deepen review and evidence, but a lighter support set never weakens the
floor. Until the mechanic is compiled, the receipt records the effective
strategy and any extra review support used.

### Ideation breakout receipt and verification

An ideation breakout that changes committed documentation is not complete at
synthesis. Record the operator's explicit scope-expansion authority in the
affected work order (or a new bounded work order), together with a receipt that
names the raw intake batch, ledger entries, product/decision/schema surfaces
changed, unresolved choices, and required review.

Local intake backup ZIPs are disposable operational snapshots. Do not put their
filenames in work orders or durable receipts, or make them review/evidence
dependencies. Provenance points to canonical intake and promoted source;
routine deletion of an obsolete local ZIP does not invalidate that provenance.

The eventual verifier and final reviewer must digest that receipt and the
promoted documents as part of their subject—not treat them as incidental notes.
They verify the selected clean-room source treatment and any direct-filing
provenance, traceability to operator intent, consistency with settled decisions
and canonical vocabulary, version/schema effects, internal cross-references, and
whether speculative choices were accidentally presented as settled. They may
propose and apply authorized, non-substantive handoff/documentation corrections.
Any correction that changes behavior, contracts, acceptance, schema, compatibility,
authority, or the validity of prior evidence returns through repair plus
a fresh independent numbered verification for the affected claims. Apply
§Independent workflows and integration to upstream incorporation and mechanical
release/projection changes; those are not behavioral repairs by themselves.
They do not promote raw intake verbatim or expand implementation merely because
the ideation describes a future feature.

Any executable helper, migration, generator, backup utility, or other ad hoc
tool created during an ideation breakout is implementation subject to the same
separation and evidence rules as work-order code. It must have associated
automated tests proportionate to its risks, be named in the breakout receipt,
and be independently inspected and executed by the verifier. The final reviewer
checks both its product fit and whether the tests cover its consequential
failure modes; “small script” is not an evidence exemption.

The default capture path for ideation opened around a work order is
`docs/intake/notes/<work-order>-expanded-ideation-<date>.md`; the naming scheme
is a convenience, not a requirement. Today `npm run backup:intake` archives only
the caller's checkout and does not synchronize it with main. The reviewed
closeout helper reconciles worktree-local intake before removal; the broader
candidate intake control in `03-architecture.md` remains future work.

## Operator-opened planning pass

The same planning commands run in an exported instance using its own records, with absent core inputs named explicitly ([fixture evidence](../evidence/WO-202/commands-final.json)).

A message prefixed `planning:`, or an explicit instruction to run a planning
session, dispatches a planning pass. It is the step the playbook calls “Plan
(Fable, main checkout)” made explicit, and it is distinct from the other two
things an operator might reach for: the Entropy Reducer is a compiled review
loadout dispatched separately against a frozen subject, which returns findings
and non-authoritative suggestions, goes through blinded refutation, and stops at
operator disposition without planning or fixing; the Repo Gardener is the
walking skeleton's founding identity, not a session.

An instance's planning pass that is handed an initiative produces one more
planning artifact: the layout, the Layout section of the initiative's
workstream document, a standing document revised in place
([decision](../evidence/WO-276/decisions.md#wo-276-d093--part-o-begins-on-checkpoint-43-an-initiatives-layout-is-a-section-of-its-workstream-document-planned-items-are-not-orders-and-a-pass-files-the-next-wave-and-the-twenty-seventh-critics-four-points)).
It states what exists, what the initiative asks, the way there in phases of
planned items and what is unknown. Planned items are not orders: they have no
identifiers and no order files, the index and the plan check read none of
them, and the workstream block's members remain the filed orders alone, so a
member named there with no order file is refused as before. The planner
writes or revises the layout before it files, and files only the next wave;
the refuter judges the filed orders and the sequence. This is the planner's
rule and no check enforces it, and core's own sequence stays the operator's.

No planning or entropy pass takes a newer starter release or merges upstream;
only the operator's words in that session do. `node scripts/launchpad.mjs
update --finish`, `update --publish` and core's `export --update` refuse under
a journaled `planning:` or `ideation:` dispatch or a pending entropy review
or refutation dispatch, naming the operator's in-session request as the
route, and `--operator-request --capture <ignored intake file>
--capture-hash sha256:<digest>` records that request with its hash in the
session journal and, for a from-core update, in the sibling receipt
([WO-257-D005](../evidence/WO-257/decisions.md#wo-257-d005--step-2-the-kits-sentence-and-a-typed-refusal-of-an-update-under-a-journaled-planning-or-entropy-dispatch)).

The prompt hook reads a dispatch from the first non-blank content line after
the host's own elements: a slash command's output block (`local-command-caveat`,
`command-name`, `command-message`, `command-args` and
`local-command-stdout`, each skipped whole), a `<pasted_content>` wrapper's
opening tag (text on the tag's own line is kept), then one leading
triple-backtick fence and surrounding blank lines. It records that line's
zero-based `prefixLine`, prefix, class and resolved role; a prefix on a later
content line is not a dispatch. Quoted examples remain prose, and one message
records at most one prefix (WO-226). A message whose first content line opens
an element outside that set, or a known element whose closing tag never
comes, is journaled unclassified with the element's name as
`leadingElement`, so the next pass can read which block the host wrote, and
text after a closing tag on that tag's own line is read as the content line.
The generated Codex hook's embedded reader and `harnessWorkerWords` read the
same line. A dispatch row journaled unclassified before the reader skipped
the host's elements (a pasted dispatch whose wrapper tag it took as the first
line) is a record and stays as written, since the fix is forward-only;
[WO-257-D002](../evidence/WO-257/decisions.md#wo-257-d002--correction-the-hook-received-the-planning-dispatch-behind-the-hosts-pasted-content-wrapper-not-the-slash-commands-block)
records the host shapes observed and the cause.

**`planning: entropy reducer`.** This exact phrase makes the pass's subject an
Entropy Reducer review rather than the register's existing rows. The pass opens
with `npm run entropy -- subject`, which names one of three things: a review to
consume, a pending dispatch to finish, or a fresh review to run. **It consumes
before it produces.** A review already filed with a bound refutation and no
disposition is this pass's subject; a new episode — about 993 s and USD 9.50 at
the pinned actor by the REVIEW-002 observation — is paid for only when no such
review exists. To produce one the pass runs
`npm run entropy -- review --transport claude-cli-print` against the committed
subject, files its receipt, and runs `refute` and `refutation-receipt` for the
blinded second worker. Either way it then disposes every surviving finding and
proposal packet **in this same pass**. Accepted findings are this pass's
candidates: they are weighed, sequenced or declined here — in the map, the
sequence and the orders, each decline carrying its `NoOpIntent` record — not
queued for a later pass to read. A proposal packet the pass gives to an order
is routed to it with `npm run entropy -- dispose REVIEW-NNN <packet-id> route
'<reason>' --order WO-NNN`, which writes the packet's `deliveredBy`; the
order's release preparation names its release, and release close refuses to
publish while a packet routed to the order names another, so a route that
merged after the order's last preparation is routed again from a planning
branch of main, which names the release the close publishes. A finding half that a standing operator
direction reserves for the operator's own pass stays recorded against that
direction rather than overruled [REVIEW-002 pass, 2026-09-22](../planning/passes/entropy-review-002-2026-09-22.md); a cold-start
byte ceiling is no longer one (§Discipline's cold-start ceiling route). The generated
`docs/planning/entropy-reviews/REVIEW-NNN.md` rows and the follow-up register
are the durable record of what this pass decided; an item left undecided there
is an ordinary unresolved register row, not a second planning pass waiting to
happen. The phrase is itself the operator request that authorizes the external
CLI launch of the pinned reviewer and its refuter, and it adds no scheduler:
nothing runs a review unless the operator opens a pass this way. A pass opened
any other way may still consume an earlier review's surviving findings as one
input among others. The subject defaults to the launchpad. A trailing
registered repository id in `planning: entropy reducer <id>` selects
`subject --repository <id>` and `review --repository <id> [<commit>]`;
a trailing workstream id selects `subject --workstream WS-NNN` and
`review --workstream WS-NNN`. The target defaults to its clone's already
fetched base-branch tip. A workstream dispatches one distinct member at a
time, with each receipt filed separately and all survivors disposed in this
pass; `self` includes the launchpad at a named commit. Selected subjects
report a needed refutation or remaining dispositions before another review;
a completed set reports `complete`, and a later explicit review starts a new
sequence. The same pinned reviewer, blinded refutation, immutable launchpad
receipts and register disposition apply. Episode cost is paid once per
repository: the REVIEW-002 observation above is about 993 s and USD 9.50
for one episode, not the whole workstream. Each pass that consumed a review is listed in the
[execution-guide record](../planning/passes/execution-guide-record.md#entropy-reducer-consumptions).

Preconditions and inputs:

1. Start on clean `main`. Most passes run between orders. An active order
   supplies context and leaves the scope of planning open, as in ideation.
   Before the first planning write, run `npm run plan -- start <slug>`.
   It creates `planning/YYYY-MM-DD-<slug>` through the classified command
   path and returns the first page of the public follow-up register. Host
   permissions decide unknown tool effects, which are advisory. A stale
   register stops startup before branch creation. Refresh it with
   `npm run meta` and include that update in the preceding checkpoint.

   Use a fresh planner session to open a pass that may need a higher
   worker cap or re-entry. A session that retains an earlier role, even
   from `resume: status`, can still open the branch. It keeps its previous
   observations and uses the configured cap. The same applies if the
   planner is still bound to a different open pass. Neither case creates
   a new dispatch to resume. [Session and recovery rules](../evidence/WO-318/decisions.md#wo-318-d014 "Core evidence").

   The opening command accepts `--cutoff` followed by a future UTC timestamp
   ending in `Z`. If startup stopped before creating the branch and
   `main` is clean, retry the opening command. If the branch exists,
   continue the bound pass in a planner session in the original checkout
   on that branch. Run `npm run plan -- start <slug> --resume` to attach
   to the one open dispatch and skip startup work. Check the original
   count and remaining uses with `node scripts/harness.mjs usage <session>`.

   The owner can [grant a higher worker cap](../KIT.md#a-planning-pass-that-needs-more-workers)
   for this dispatch. Use the planning form of `accept-overrun` in the
   attached session with the owner's exact message in ignored intake.
   The host's message record establishes the owner, and the actor flags
   identify the recorder.

   In Claude Code, a prompt can precede its delivery. For each matching
   prompt the grant command checks the host's evidence separately. A
   pending repeat cannot hide an earlier confirmed grant. For a prompt
   the hook could not attribute, the command checks that submission in
   the same transcript. It compares all typed text, including text beside
   attachments. The hook observation stays as recorded.

   A direct prompt needs its own user delivery. An enqueue without a
   command mode must await a matching user delivery or a queued command
   in prompt mode. Earlier queued deliveries in that batch can precede
   the grant. A worker copy, a system notice or text from before the
   submission supplies no authority. If confirmation fails, retry after
   delivery or have the owner type the grant again in the attached session.
   [Delivery evidence](../evidence/WO-318/decisions.md#wo-318-d018 "Core evidence")
   and [matching rules](../evidence/WO-318/decisions.md#wo-318-d019 "Core evidence").

   Re-entry carries the ceiling and the count.
   Successful `plan publish`, the cutoff or `npm run plan -- cancel <slug>`
   ends the grant. A later pass reads its own policy.
   [Planning dispatch decision](../evidence/WO-318/decisions.md#wo-318-d004 "Core evidence").
2. Start from the product. Read what this root's owner is after and how far
   it stands. In core that is the _Focus_ of `docs/planning/sequence.md`,
   with the table of where it stands, and `docs/planning/operator-intent.md`.
   In an instance it is the layout of the initiative the pass serves
   ([Plan an initiative in waves](../KIT.md#plan-an-initiative-in-waves)) or,
   where there is none, the owner's dispatch. Say in the pass's answer what
   of it the pass moves.

   The readings that follow are the kit's own. They show what stops an
   instance, the operator or every order, and a pass that plans from them
   alone plans the kit's work on itself
   ([the pass of 2026-12-21](../planning/passes/the-line-serves-the-focus-2026-12-21.md#readings "Core evidence")).

   Read `npm run plan -- failures`; route each failed report's cause in the pass.
   Its `pairedRounds` table counts, for every order whose header declares a
   paired first round and whose decisions record that round's findings, what
   only the combined worker found, what only the three kinds found and what
   both found, by class, with each order's first verification and the sums.
   Each order a pass files carries `**Review ladder:** paired` among its
   header fields until a pass has read fifteen such rounds; that pass sets
   the default size and retires the value
   ([WO-276-D039](../evidence/WO-276/decisions.md#wo-276-d039--part-c-as-built-the-blocking-rule-in-every-brief-one-review-for-a-fix-the-ladder-line-and-the-paired-record)).
   `plan failures` also lists dispatch bound stops, acceptances and the next
   same-order lifecycle event with its delay; use that data to judge whether an
   intervention helped. `plan start` counts local closes, denials, interventions,
   long phases, repeated gates and eight recent closes' tracks (WO-178).
   Denials, interventions and stops include each closed order's journals while
   its retained lane lasts, counted for that order; `retainedJournals` names the
   lanes read, their window and the oldest lane's start, so one order's counts
   change once its lane is pruned. The start block's 1 KB bound is measured on
   compact JSON, and an overrun prints one line naming the command instead of
   refusing the branch; an acceptance recorded with `--ceiling unlimited` reads
   `unlimited` (WO-237).
   `plan start` counts numeric reopening conditions; `npm run plan -- conditions`
   lists them without refusing entry (`--slow` for gate timings, WO-175).
   Its complete-run condition, `plain-gate`, reads the fresh passing complete
   runs of thirty days in the plain and the review selection, each sample
   named with its selection, since the lifecycle makes review runs; a
   per-task row is read only for a task the newest complete run holds
   ([WO-276-D047](../evidence/WO-276/decisions.md#wo-276-d047--part-d-as-built-the-control-and-what-it-can-show-the-convoy-the-shards-the-file-order-the-conditions-reading-and-the-cases-that-follow)).
   Read the deferred register rows whose reopening condition opens with an
   order's lifecycle event against the control phases and re-dispose each
   fired one in the pass: the REVIEW-005 and REVIEW-006 passes each found
   fired triggers the pass before had left (FUP-0086 and FUP-0113 on
   2026-10-02; FUP-0044 and FUP-0091 on 2026-10-10).
   Read canonical status, [the sequence](../planning/sequence.md), and this
   guide's planning and ideation sections. Use scoped candidate, ledger and
   order lookups as the current pass requires. The generated index and map
   remain navigation aids rather than whole-file startup prerequisites.
   Use the follow-up feed to select scoped source reads. Its counts and `next`
   command expose the remaining pages; a page is at most 8 KB and eight rows.
   Unresolved items remain queued across passes even when this pass does not
   choose them. The feed is navigation, not authority to activate an order.
3. Choose as the operator's partner. Choosing what not to build is the
   planner's work ([the core bet](00-vision.md#the-core-bet "Core evidence")),
   and an order that meets the letter of a request without its goal is
   worth nothing ([Quality](05-pattern-library.md "Core evidence")). For each order the pass
   would file, say who gets what they lack today or whose stop it removes,
   and compare it with the strongest product work it would displace and with
   doing nothing ([§Goal-aligned decisions](#goal-aligned-decisions)). No
   queue has to drain first.

   A request, a complaint and a reopening condition that has occurred are
   reasons to weigh something, and none is a reason to file it. This
   replaces [the rule of 2026-09-27](../planning/passes/onesie-twosie-followup-drain-2026-09-27.md#13-the-operators-answer-decisions-made-under-delegation),
   under which a direction or an occurred condition was enough. Where the
   evidence says something else than the operator does, say so with what you
   recommend, and keep to it until the evidence changes.

   Act on what the pass recommends in the same turn. An act that is the
   operator's alone, such as the withdrawal of an order that has started,
   goes into the plan, and the merge puts it in force
   ([how work runs §4](14-how-work-runs.md#4-how-the-queue-runs)). Leave the
   operator no step to do by hand.

   No phase is dispatched in a withdrawn order's worktree. Its own log does
   not hold the withdrawal and still reads as open. It also holds intake and
   journals that exist nowhere else, so no session removes it by hand.

   Record a decline that a later pass would otherwise weigh again, with its
   evidence and what reopens it, in the `NoOpIntent` shape.
4. `ideation:` entries in the same dispatch run the complete ideation pipeline
   first; their synthesis is planning input.
5. An instance's observations and requests arrive from its root
   `FOR-CORE.md`: each of its final reviews appends an entry for what the kit
   got wrong or made hard during that order, and each of its planning passes
   reads the file at entry, appends its own entries there, sets `answered` on
   those a release it has taken answered and writes no block for core in its
   planning document ([decision](../evidence/WO-276/decisions.md#wo-276-d057--part-g-as-judged-the-seeds-name-claude-code-alone-a-discovery-record-turns-no-host-on-the-operators-commands-are-a-generated-page-and-what-core-should-hear-is-one-file)).
   The operator paraphrases the entries they choose into a core `planning:`
   dispatch or sends them; nothing leaves an instance on its own, the cadence
   is the instance's (operator question, 2026-10-21), and WO-193's filed
   requests are recut around this file before that order reopens. Each entry
   says whether it stops that instance's next order: an instance asks core
   only for what does and has no working route there, and what the operator
   carries is the operator's choice (operator direction, 2026-11-09, ignored
   capture SHA-256
   `9006bd8cbcdabb5647594adb6893150aaff9e5a8ee74260a4e890e9cba3d69ae`;
   [the 2026-11-09 pass](../planning/passes/whole-plan-and-codebase-review-2026-11-09.md)).
   The pass reads each item against the
   record it names and files, declines or defers it with its reopening
   condition, and its document answers each item under _Orders_ or
   _Declined_. What ships reaches the instance in the release that carries
   it, whose Read before upgrading says what its owner must know. The rest
   the instance's next pass reads in core's planning documents, at the commit
   the instance's `UPSTREAM.md` names
   ([What core should hear](../KIT.md#what-core-should-hear)). No pass writes
   a block for the operator to carry unless the operator asks for one. An
   item is
   evidence the operator carried, never operator direction
   (the 2026-10-20 and 2026-10-21 passes). An ask names the remedy its
   instance's session chose: the pass reads the evidence under it against
   what the operator needs from that host before it reads the remedy, and
   files the remedy only when the two agree (the host-refusal screen below;
   the 2026-11-08 pass). A release's Read before
   upgrading says what an instance must read, and nothing else obliges an
   instance to take it (operator question, 2026-10-22). A private instance
   whose operator never clones core carries its needs the same way, in the
   operator's own generic words (operator direction, 2026-10-30).
   When dispatching with a pasted block, put the dispatch on its first
   content line; one opening fence and blank lines are admitted, while a
   later quoted dispatch does not select a role.
   A capture holds the operator's own words: a block the operator pasted
   that a command or another session wrote is kept whole in the ignored
   local planning lane (`docs/control/local/plan/`), and the capture names it
   and its SHA-256, so the verbatim screen compares committed text with what
   the operator wrote
   ([WO-276-D109](../evidence/WO-276/decisions.md#wo-276-d109--part-r-opens-on-checkpoint-50-the-sites-that-compare-an-orders-number-with-one-of-cores-the-readers-of-what-the-part-moves-and-the-two-gates), [WO-276-D112](../evidence/WO-276/decisions.md#wo-276-d112--part-r-as-built-the-predicate-at-ten-sites-a-withdrawal-as-an-orders-first-event-a-register-judged-as-it-is-left-a-known-issue-disposed-the-preflight-advisory-and-the-re-task-and-capture-rules)).
   A block a session drafts for the operator to paste into an instance
   carries that session's authority and not the operator's, whatever its
   grammatical person: an instance pass reads it as context and reads only
   the operator's own typed words as direction (the fork's block of
   2026-10-26, item 1: a rule drafted into such a block by the 2026-10-24
   pass, never given by the operator, became a workstream rule and an
   allow-list that stripped every definition from a 3,463-row catalog
   before the operator struck it; the 2026-10-28 pass annotated that block
   and recorded this rule).
6. GitHub issues on this repository are the external idea intake (operator
   direction, 2026-10-24): the operator or an autonomous agent files an idea
   as an issue, and the pass lists the open issues (`gh issue list`), reads
   each against the record it names and files, declines or defers it with
   its reopening condition, as it does a fork item; the idea ledger is
   drained into the operator's instance's UI, where an idea lives first as a
   toy, and is not fed new entries by this route.
7. Every committed document is one of three kinds, derived from its path by
   [`document-kinds.mjs`](../../scripts/lib/document-kinds.mjs), whose kit
   kinds fix the paths the kit's own commands write in every instance, with
   the overrides in [`docs/control/documents.json`](../control/documents.json),
   and the pass writes to each in its own way. A standing document (a product
   document, the sequence, the map's catalog, a workstream, a repository
   profile, an instance's operator record, a root instruction file, a README)
   states what is so for a named reader: a change replaces the sentence that is
   now wrong and links the record, and no dated account of what happened is
   appended under its headings. A record (an order's decisions and evidence, a
   pass's own document under [`docs/planning/passes/`](../planning/README.md),
   a verification, a final review, a receipt, a release note) is dated and
   immutable, one per event, reached by link and never named by a reader entry
   point. A generated document is derived by a command and never edited by hand.
   An instance's operator record is a standing document: it carries the
   operator's standing directions, each as the rule with its date and capture
   digest, and never an account of the day, the history of how a rule arrived
   or a characterization of the operator; the pass's own document holds the
   day. A pass reads that record at entry, before it weighs a new directive.
   A rule every session must apply, whatever its role, is written into the
   root instruction file's floor, the one text every session reads untold: a
   rule kept only in a workstream's section reaches the sessions that read
   that workstream. A standing rule enters that record, or any standing document, only
   from an operator message the session journal holds: the pass names each
   one in its document's `Rules recorded` block, which `plan start` writes
   empty, as `{rule, document, section, message: {sessionKey, recordedAt},
captureDigest}` with an optional `class`, and the plan check reads that
   message's journal row, in the live journal directory or in a closed
   order's retained lane under `docs/control/local/retained/WO-NNN/harness/`
   in this checkout or main's (WO-257), and refuses a rule with no row, naming
   the places read, one from the host's
   task notification, one from a background worker's hand-back, one from a
   message the hook classed a question, a
   `class` the row contradicts and a digest that is not the message's. The
   prompt hook journals a hand-back, which the host queues in the same prompt
   mode as the operator's own messages, by its envelope (an `agent-message`
   element naming the worker, the host's frame line, the report indented by
   the host): its row carries source `host-agent-handback` and attribution
   `host`, and `plan failures` counts it apart from the interventions, as it
   counts the host's task notification
   ([WO-259-D008](../evidence/WO-259/decisions.md#wo-259-d008)). The
   operator reads every new rule in one place and strikes one by removing its
   entry
   ([WO-254](../evidence/WO-254/decisions.md#wo-254-d010--a-rule-is-written-once-in-the-open-the-rules-recorded-block)).
   The reader entry points are the root instruction file's Start here, the
   generated skills' and role roots' `Read:` lines, this guide's cold-start
   read order, the kit guide's First steps and the repository's front page
   `README.md`, the kit's `front-page` default entry point (every line of
   the page is in scope, and its `How to start: <path>.` line counts as a
   link; an instance that declares `documents.json` lists it there, since a
   declared list replaces the defaults; WO-257); `npm run test:docs` refuses
   an entry point that names a record, the front page excepted since it may
   link a record (WO-257), and reports a standing document that no
   entry point names, no standing or generated page a reader reaches links to
   and no program reads. `npm run plan -- documents` adds the read census:
   the sessions whose journals read each document over the last N releases (N
   from `documentCensus.releases` in `docs/control/budgets.json`, five when
   unset), a lower bound because Codex tool calls are unhooked. A standing
   document that is unbound and unread is red-tagged: `plan start` writes it
   into the new pass document's red-tag block, which names the pass whose
   block it follows, so the order of passes is recorded rather than read from
   dates or names. The pass after it removes the document or folds it into
   another and writes the disposition there; a tag stays open across passes
   until a block disposes of it, a removed document's included, and
   `npm run test:docs` refuses a tag older than one pass without one. Nothing
   removes a document by itself, and size never decides: a document a role reads
   at every dispatch stays whatever its length
   ([the 2026-10-28 pass](../planning/passes/document-contract-and-release-close-2026-10-28.md);
   [WO-238](../evidence/WO-238/decisions.md#wo-238-d001--kinds-by-path-class-the-entry-points-and-a-reader-binding-that-counts-programs)).

   A long paragraph is a smell, and length alone is no fault: a document
   that is easy to follow may be long. `npm run test:docs` lists each
   paragraph a branch adds or changes in a standing document that runs past
   the instance's figure, by file and line, for the stage at hand to read
   and, where it is hard to follow, rewrite.

   The figure is `documents.paragraphWords` in `docs/control/budgets.json`,
   120 words when unset and null for no list; any other value is named in an
   advisory and the list then uses 120 words. The list refuses nothing and
   keeps no total,
   an instance's list leaves out the kit's own documents, and
   `node scripts/docs-check.mjs --long-paragraphs` prints the same reading of
   every standing document
   ([WO-281](../evidence/WO-281/decisions.md#wo-281-d010--step-4-the-document-check-lists-the-long-paragraphs-a-branch-writes-in-standing-documents-at-a-figure-of-120-words-and-prints-the-whole-list-on-request);
   [a figure the check cannot use stops no command](../evidence/WO-281/decisions.md#wo-281-d022--round-ones-fixes-as-built-the-rule-table-regenerated-a-case-for-criterion-3-no-refusal-over-the-figure-the-cases-the-reviewers-found-missing-and-the-guide-and-the-map-changed-where-a-reader-was-stopped-or-the-text-read-as-filler)).
8. The critics' record is read at every pass, by a critic of the critics.
   The kit does not launch it by name: that was Part A of WO-288, which
   the pass of 2026-12-13 declined with what reopens it
   ([its answer](../planning/passes/standard-pass-instance-returns-2026-12-13.md#wo-288 "Core evidence")).
   The input is core's alone: its pass launches one research worker with
   [the brief the 2026-11-16 pass kept](../planning/passes/the-kit-stops-no-work-2026-11-16-critic-of-the-critic-brief.md),
   which an instance does not carry, over the criticisms and the
   operator's recorded corrections since the last pass.

   The worker answers first for each remedy of the last pass, an order or a
   recommendation: whether it held, broke, met no occasion or was not done,
   with the line or the commit that shows it. The pass writes those answers
   as its [_Earlier fixes_](15-what-each-document-says.md#planning-pass),
   beside the earlier orders on its own subject. For each class the worker
   reports and each change it recommends, the pass changes a document in the
   pass, files the change in an order, or declines it with what would show
   the decline wrong; one given nothing is read again when it comes back.

   A class that came back while a rule for it stood is answered first by
   looking for what the kit itself said at the moment of choice: a
   command's output, an order's form, a record's schema. In the two
   costliest recurrences of November a written rule stood, and the
   session's own record names a kit output, a pending register row or the
   order's steps that said the opposite
   ([the 2026-11-16 pass](../planning/passes/the-kit-stops-no-work-2026-11-16.md#the-critics-record)).

**`planning: refute` and `planning: refute full`.** These exact phrases load
the dedicated refuter skill in either harness. The parent runs
`npm run plan -- refute` (add `--scope full` for the whole horizon; `--direct`
remains an alias). The command verifies the committed subject equals the
workspace and prints the canonical prompt and closed JSON schema on standard
output and, on the error stream, the parent's steps, which are the refuter
root's own paragraphs. A planning pass reaches its refutation through that
command and loads no second skill; the phrases above load the refuter's root
for a session dispatched to refute alone
([WO-276-D055](../evidence/WO-276/decisions.md#wo-276-d055--part-f-as-built-the-shared-rules-as-records-the-rule-by-role-table-the-refutations-steps-from-its-command-the-review-helpers-section-and-the-meters-second-number)). The parent
spawns one fresh background worker without inherited conversation, supplying
only that prompt and the shared goal card. In Codex this uses `spawn_agent`
with `fork_turns: none`; in Claude it uses the generated `dotln-worker`
type, which holds the instance's `default` worker. Where the operator asks
for another worker or model, `npm run plan -- refute --model <name>` prints
that launch beside the prompt, as `npm run worker -- show <name>` prints it
(§Model-specific notes). The worker
judges the supplied prompt directly, returns its frozen JSON and a truthful
single-line statement of at most 4000 characters, and makes no repository or
Git writes. The parent remains the sole writer and can finish independent
closeout work while waiting without changing the frozen subject. Save the
worker's judgment and statement in ignored local files,
then run `npm run plan -- receipt <result.json> --statement <statement.txt>`
with any required `--dispositions <file>` and the `--worker-type` the launch
was printed with: `dotln-worker` for a Claude launch, which an omitted flag
records, and `codex-spawn-agent` for a Codex spawn.
The response and receipt record the worker type as the parent's launch
attestation, separately from unavailable effective model/effort. The helper validates, screens,
files and commits the immutable pair with a plain subject and runs the plan
check. No ad hoc receipt code is needed.

The default pass scope judges orders created or changed by the latest dated
planning pass, plus the sequence; unchanged orders carry their latest verdict
by hash. The receipt records scope, carried identities and dispatch-to-file
wall-clock. Wall-clock is observed, with no pass-budget refusal.
Full scope judges every order. Independence remains session-attested; no
unknown model setting becomes readback. The subject is built from the
sequence and then the open members of each `track: separate` workstream, in
the workstream's member order, so those members are judged and inside
`amend-order`'s horizon; a closed member and an order of a workstream
without that track are not added (WO-257, the fork's items of 2026-11-04
and 2026-11-05). `plan check` builds the subject it compares with a receipt
under that receipt's own rule: a receipt filed before the separate-track
projection judged the sequence alone, so a member filed since waits for the
next receipt rather than failing the comparison ([decision](../evidence/WO-258/decisions.md#wo-258-d016)).
The sequence holds 0 to 100 orders: once the last order has closed, a pass
may let it leave and file none, and the refuter's prompt names the empty
sequence as its subject ([decision](../evidence/WO-258/decisions.md#wo-258-d015)).

After drafting, commit the planning subject locally and use this background
worker workflow for independent refutation. External review through
`npm run plan -- refute --transport <name>` requires an explicit operator
request; never fall back to it automatically. If background workers are
unavailable, preserve the pending review and report the limitation. Repair a
worker's result formatting with that same worker without rerolling its judgment.
An explicitly requested transport's failure includes its CLI exit code and stderr. Direct and external
judgments retain the same hold and disposition rules. Finish with
`npm run test:docs`: index, publication, formatting, plan and current-document checks. It builds
missing/current runtime output for the named projection comparisons, without
the product or machinery fixture suites. The [receipt convention](../planning/refutations/README.md)
details the result and provenance contracts.

After the refutation receipt is filed with its holds answered and
`npm run test:docs` is green, a planning or ideation pass on a planning branch
writes `docs/control/local/plan/pr-body.md` with the title in the opening
level-one heading and runs `node scripts/refute-plan.mjs publish` to push
the branch and open its `:memo:` pull request.

The emitted `.claude/settings.json` allows three publish helpers by their
node spelling. They are the planning command above,
`node scripts/launchpad.mjs update --publish` and
`node scripts/worktree.mjs publish`. Unless `autoMode.classifyAllShell`
is set, Claude Code resolves these rules before its auto-mode classifier
([decision](../evidence/WO-246/decisions.md#wo-246-d010--the-operator-authorizes-the-two-allow-rules);
the third rule is WO-257's, authorized as the first two were,
[D022](../evidence/WO-257/decisions.md#wo-257-d022--step-17-the-target-publish-helpers-allow-rule-and-the-new-session-line),
and it also admits the publish of an order's reviewed branch, which the
reviewer's root names in that spelling,
[decision](../evidence/WO-343/decisions.md#wo-343-d002--the-publish-run-in-the-launchpad-checkout-is-written-in-the-node-spelling "Core evidence")).

The planning helper admits a `planning/<date>-<slug>` branch
with a clean tree and its planning document committed. As the target publish does,
it lints the title and body, refuses AI attribution, proves gh and its login for
the repository `origin`'s push URL names, pushes from a host-created lane and
opens the pull request with `--repo`; a failed create is followed by a lookup that
adopts the open pull request whose head, branch and base match, so a retry repeats
no push and opens no second one ([decision](../evidence/WO-246/decisions.md#wo-246-d004--one-helper-with-two-doors-linted-as-the-launchpads-own-text)).

`node scripts/launchpad.mjs update --publish` is the same helper for an instance's
update branch. It takes the body and heading from
`docs/control/local/plan/update-body.md`. The dispatch phrase is
the operator's authorization for those two effects; the pass never merges.
A target-scoped pass publishes its product and planning files with `plan
target-publish` under the registered profile and operator grant, then records
the printed repository, commit and paths in its own planning document.

The refuter's platform-first standard is the operator's direction of 2026-09-12: the point is to create a platform, not to prove every
constructible case before filing, and the refutation pass must be made worth
its cost before a later pass pays it again. New judgments use `aligned`,
`aligned-with-findings` and `misaligned`. Only misalignment supported by an
observed failure or a supplied vision passage holds. A constructible counterexample is a known issue with a concrete
reopening observation. Each judgment answers critical-path and NoOp cost,
all eight system traps, removal balance, and failure behavior. Missing cost
observations remain unknown.

In an exported instance the refutation goal standard composes the guide's
marked `dotln-goal-rules` blocks with one nonempty `dotln-purpose` block in
`docs/product/purpose.md`, or names that purpose unavailable when absent.
The instance declares that contained regular file itself. Malformed markers
or a malformed declaration refuse; core's purpose and critical-path sentence
are not substituted. Core's whole-section standard and historical subjects
keep their bytes and meaning.

There is one judgment per planning pass. Repair a named criterion and record
`npm run plan -- dispose <receipt-id> <hold-id> '<disposition and reason>'`.
A receipt's known issue is disposed as a hold is: its identifier is built as
a hold's is and is printed as `knownIssues` beside the holds by the command
that files the receipt, a receipt stores nothing more for it, and the
disposition binds the repaired text the same way, so a pass that repairs what
its own refuter named records the repair without an operator authorization it
does not have; an override names a hold alone
([WO-276-D109](../evidence/WO-276/decisions.md#wo-276-d109--part-r-opens-on-checkpoint-50-the-sites-that-compare-an-orders-number-with-one-of-cores-the-readers-of-what-the-part-moves-and-the-two-gates), [WO-276-D112](../evidence/WO-276/decisions.md#wo-276-d112--part-r-as-built-the-predicate-at-ten-sites-a-withdrawal-as-an-orders-first-event-a-register-judged-as-it-is-left-a-known-issue-disposed-the-preflight-advisory-and-the-re-task-and-capture-rules)).
The existing control log binds the original and accepted criterion text, including
repairs of historical holds. A goal-review disposition or override also binds
the exact old and accepted Cost declaration when that field changes. It admits
only those bound repairs; no second judgment follows unless recorded evidence changes. A timestamp refresh
alone is not new evidence. An operator-authorized override retains its ignored
intake capture and provenance. Accepted text cannot be raised as another hold;
later concerns become known issues with reopening observations. There is no
third-hold stop. Historical receipts retain their original bytes and meaning.

The gate is forward-only from the mechanism's first-parent introduction/merge
date. Earlier headings, including same-day headings already present at that
boundary, are exempt. Every later dated planning-pass heading needs an addressed
receipt. The latest receipt remains bound to its original committed subject.
The continuing-work gate compares both HEAD and workspace inputs with it,
admitting an assigned release placeholder, appended execution-record
sections, and appended dated capability additions or reassessments for orders
in that reviewed sequence, including new ids. Verification, final review and
the next planning receipt judge their level claims. It reports these execution updates separately;
they are not a fresh planning verdict. Existing text and rows, objectives,
dependencies, non-goals, sequence, vision and roles still require a
matching subject. WO-139 adds the explicit execution-amendment route for
operator-authorized scope changes: record the authorization in the affected
order's structured decisions, then run `npm run plan -- amend-order WO-NNN
WO-NNN-DNNN "operator authorization and bounded scope"`. The helper appends
`PlanExecutionAmended` to the existing planning control log, binding the
current planning receipt, original order, approved order text and individual
decision. It preserves existing execution evidence; later strict execution
appendices and release-title retiming remain admitted. Unrecorded changes
still fail; criterion drift names its criterion, while a non-criterion byte
change can fail without naming its order. The decision records the authorization;
the `PlanExecutionAmended` event binds that decision but has no actor field.
Neither is a fresh planning verdict or a way to discharge an independent hold.
This route requires an order in the latest judged horizon. A never-judged
seed order has no receipt to amend: record the actual operator authorization
and bounded change in its structured decisions, then run the ordinary
planning, document and lifecycle checks. That record grants no extra
authority and supplies no planning verdict or hold disposition. A dated
planning pass missing a required receipt must still complete normal
planning/refutation; never fabricate a pass merely to enable amendment.
Do this during authorized execution rather than carrying an
inherited failure through later reviews [WO-139-D002, the WO-053 amendment,
2026-09-18](../evidence/WO-139/decisions.md#wo-139-d002--clear-authorized-execution-amendments-through-planning-continuation). An authorized status writeback to
product 00's The one-paragraph story can be bound in that decision's optional
`executionWritebacks` array: one entry names `path`, `section`, `criterionId`,
`criterionHash`, `sourceHash` and `acceptedHash`. The criterion hash is SHA-256
of the exact reviewed criterion text; the section hashes are its reviewed and
accepted planning-input hashes. The current amendment must bind the decision
and order, and the named criterion must remain unchanged. Only those exact
story-section bytes continue; other planning inputs retain their checks.
Changing accepted bytes requires rebinding through `amend-order`. The gate
judges the workspace through the order's latest unwithdrawn amendment, so a
later workspace amendment restates its writeback. The committed snapshot is
judged with its committed amendment log and decision bytes; a pending rebind
or withdrawal does not rewrite that history. A current authorization can
also approve committed bytes. The most specific matching approved source
takes precedence over an older prefix. This is
reported separately as `authorized-execution-writeback` [WO-118-D004 and D007, 2026-10-13](../evidence/WO-118/decisions.md#wo-118-d004--exact-authorized-status-writeback). If committed execution overwrote an existing capability row, restore the judged
source and append the exact newer row as a dated reassessment. The continuing-work
check reports a pending history repair before commit only when every changed HEAD
line is a same-ID capability row preserved byte-for-byte in that appendix, with
all historical bytes restored. Dropped claims, changed headings, changed IDs and
other committed edits still fail. After commit, ordinary reassessment rules apply.
Criterion and goal-review Cost repairs use their text-bound disposition. Producing a new receipt still requires its
complete committed subject and an identical workspace. Earlier receipts keep
their judged revisions, with unresolved holds carried through the receipt chain.
WO-126 has one explicit contract-adoption exception: the exact
legacy-unavailable Cost declaration may be inserted after an existing order
heading without rewriting its prior verdict. It claims no measured reduction;
new refutations judge that missing evidence. Arbitrary headers and substantive
authority edits remain outside this exception.
WO-135 also admits the exact release-header correction from
`patch, evidence-only. A` to `patch. Evidence-only: a` (likewise for minor and
major), preserving the release type and every following description byte;
it reports `release-classification-format` without rewriting the receipt.
`plan check` and `work-orders index --check` check every unmet typed blocking
edge between sequenced orders and refuse a blocking edge inside a two-entry pair;
larger groups retain serial dependency order. On a `planning/` branch created by
`plan start`, Claude hooks refuse classified repository writes outside `docs/`
and root Markdown (WO-135); external scratch remains admitted, Codex carries
the same duty as role text, and `operator override:` admits authorized recovery.
The six manual redirect receipts are
pre-mechanism evidence and are never rewritten or re-run by this gate.

A pass derives each artifact below from this list and from the check that
judges it (`plan check`, `work-orders index --check`, `test:docs`); an
earlier pass's document or order is evidence of what happened, never the
pattern for the next one, and a shape this list does not name is left out or
named as the pass's own choice.

`plan start <slug>` writes the pass's document under `docs/planning/passes/`
with these section headings: dispatch and capture, readings, orders filed and
amended, register, red tags, NoOps, sequence, write-backs, process cost, and
validation; it also prints the documents report of `npm run plan -- documents`
and writes the red tags into the red-tags section. It prints one
`<step>: <h> h <m> min` line as each startup step completes, for failures,
conditions, census, prune and branch, so a slow start says
where its minutes went; its prune is the bounded step of §Workflow closeout
and releases. The headings
live in [planning-document.mjs](../../scripts/lib/planning-document.mjs);
change them together with this paragraph. Fill those sections with useful
information for the pass; do not copy a predecessor's outline.

Standard artifacts, all doc-only:

- a compaction-safety capture of the dispatch in ignored intake;
- for an ideation batch, one dated ledger section; a planning pass adds only
  a dated registration heading that links its planning document, because the
  plan tooling still finds passes by their ledger headings, until WO-088 moves
  registration out of the ledger (the idea ledger holds the operator's own
  ideas; operator direction, 2026-10-13);
- the sequence revision, from which closed entries leave at each pass (the
  Closed section of the generated index's history page is their record) [REVIEW-002 pass,
  2026-09-22](../planning/passes/entropy-review-002-2026-09-22.md), and scoped map rationale, tracks, preflight, candidates,
  catalog rows and provenance;
- a blinded refutation receipt pair under `docs/planning/refutations/`,
  produced by `npm run plan -- refute` or the direct-session form, with all
  holds answered through the checked disposition chain or attributed
  override events;
- zero or more planner-synthesized work-order drafts, each with `Model:` and
  three-role `Effort:` lines, a `Cost:` header naming additions and removals in
  wall-clock, context bytes, commands, tokens and steps, provenance, a dated
  observed gap, acceptance criteria whose last names both `npm test` and
  `npm run test:docs` [off-ramps pass, 2026-09-25; WO-111 VER-001 B3](../planning/passes/off-ramps-5s-entropy-2026-09-25.md),
  a Preflight line naming, as `npm test -- --only <suite>`, each suite
  the order's change reaches: the lifecycle reads the line, the order's one
  complete run supplies those suites' rows (a target order keeps its
  repository's declared target gate), and a step's own check is a single
  case, by the screen below (§Preflight before the full gate), a Design
  naming at
  least one rejected alternative and the axis it differs on (2026-10-17
  pass), evidence, non-goals,
  and operator-review assumptions; an order
  that changes a file the feedback verifier judges (`FEEDBACK_SOURCE_PATHS`
  in `packages/skeleton/src/feedback-audit.ts`) beyond a component release
  label, or changes the regenerated feedback report, names the feedback
  re-mint and one live feedback self-host episode in its Cost line and
  dispatch dimensions (WO-147 D010; WO-154 D001 keys schema 2 feedback
  editions on that judged behavior, so a registered-source edit that leaves
  both unchanged needs no live episode; a compiler release moves only the
  policy hash the console binds, so it owes the deterministic
  `feedback-evidence --carry` and a console re-pin, never a live episode,
  WO-154 D011); an order that edits any other
  registered evidence source (`scripts/lib/evidence-sources.mjs`) names the
  deterministic re-mint of each edition whose check it stales (WO-152 D004:
  `evidenceSourceContent` normalizes component release labels away, so a
  version-only bump never makes an edition stale); an order that edits a
  declared source of a machinery suite (`machinerySources` in
  `scripts/test-runner.mjs`) names `npm test -- --review` in its final
  criterion: handoffs use the declared Preflight suites and final review
  runs the complete review selection (WO-144 D010; WO-216);
- product-doc write-back for durable understanding, with the publication
  index and edition locks repaired in the same pass;
- `npm run meta -- --plan-cost` refreshes the subject-hashed cost table
  after the subject revision. The table is the measured record the plan's
  independent reviewer reads: one row for each order of the subject, and
  the meter's five trap signals over the last five closed orders (among
  them the operator's corrections and directions, guard refusals, and the
  growth of the gate and the cold-start documents). It is written whole,
  with no size limit
  ([what it is and why it stays](../planning/passes/v1-0-0-instance-returns-and-followups-2026-11-14.md#the-planning-cost-table-what-it-is-and-why-it-stays)).
  Stale or missing observations are labeled; cost shortfalls become
  planning input and never create an automatic structural hold;
- `npm run work-orders -- index` regenerated and `npm run test:docs` green.
  A document-only pass runs no code suite.

An acceptance criterion says what a write-back states and where, without a
byte count; a figure in an order filed earlier is the planner's estimate, never
a bound a role trims reviewed text to meet [2026-09-30 pass; WO-172 theme 14](../evidence/WO-172/decisions.md).
No byte ceiling judges a document: its size is not its usefulness, so no role
trims reviewed text to a number and no review asks the operator to settle bytes
([WO-238-D005](../evidence/WO-238/decisions.md#wo-238-d005--document-byte-ceilings-retire-role-cold-start-ceilings-stay)).
The role cold-start ceilings in `docs/control/budgets.json` stay (§Discipline). A duty an order owes beyond its criteria (a carry-in, a
boarded item it takes, a known issue an earlier receipt named) is written in
that order under `Known issues and carry-ins`; a known issue from the pass's
own receipt, which finds the order frozen, goes on its catalog row until a
later pass amends the order [2026-10-02 pass](../planning/passes/standard-pass-2026-10-02.md).
A wrong statement of fact in an order is not a known issue and is never carried
there. Before `plan refute` the pass checks every repository path its orders
name against the tree, where a path that neither exists nor is created by its
order is a defect. A planning
branch whose pull request is not merged is a draft, its receipt included.
While it is open the pass corrects its own errors in the orders and takes the
operator's further direction into the same pass, a new order or a changed
sequence among it; it removes the receipt the change outdates and has the
final subject judged once more, so that the receipt the operator merges is of
the plan the operator merges. The pass does not ask the operator for a second
pass to do what this one can, and `amend-order` is for an order already on
`main` (operator direction, 2026-11-09, ignored captures SHA-256
`e9baaba2af6587a90ef5aecabb3dcdeb43cef9cedfc7e4eedddf450dedf10b53` and
`a366926793c327b76be17700fc3c70c632d5d761cbc6bb3bf90c15afad3e6bdc`).

An order gives the executor every step the executor can perform (operator
direction, 2026-09-28): none is marked operator-run or routed to the
operator. A live feedback episode an order owes runs in the executor's
session on the instance's `default` worker for its host (the spawned-agent
rule of §Model-specific notes), with no operator
authorization and its cost accepted; a repair that edits a
judged source again runs another the same way. A step the order's objective
gives the operator (a session the operator witnesses, a run in the operator's
own fork, a grant only the operator's account holds) names its fallback for
the case that it has not happened by handoff.

An order carries an `Execution plan`: numbered steps in execution order,
each naming one file (existing, with the function or export it changes, or
new, in a directory that exists or an earlier step creates), the change, and
the command that checks it; write-backs last, each with the section heading
as it reads today; then the handoff sequence of §Discipline. A step that
cannot be written until another order merges says so and names what will be
known then.

Screens before filing, each with the record of the pass that set it (the
failures behind each are in the
[execution-guide record](../planning/passes/execution-guide-record.md#why-the-planning-screens-exist)):

- An order that says no code ships is checked against every cited design for
  work assigned to it ("a model episode in WO-NNN", "supplied by WO-NNN") and
  against every criterion that needs capability the tree lacks
  ([2026-10-07 pass](../planning/passes/machinery-reset-2026-10-07.md)).
- No criterion requires a deterministic reading of natural language or
  free-form Markdown, which includes counting its sentences; a classification
  of wording is a persisted judgment supplied as input, and a record inside a
  document is a marker block holding JSON or a typed field
  ([2026-10-07 pass](../planning/passes/machinery-reset-2026-10-07.md)).
- Verification judges each criterion as written, so a scope decision recorded
  in a Design, a step or a known issue is written into every criterion it
  narrows, and no step contradicts a criterion
  ([2026-10-13 pass](../planning/passes/standard-pass-2026-10-13.md)).
- An order whose criteria need a live run names, at its base, each surface the
  run must show, write or traverse, and whether it exists and has been run
  ([2026-10-13 pass](../planning/passes/standard-pass-2026-10-13.md)).
- An order that changes a contributor rule on operator messages or turn
  endings, the prompt hook's operator-message context, or the Stop hook's
  decision runs `DOTLN_LIVE_HARNESS=1 node scripts/operator-turn-episode.mjs`
  once at its handoff, after its last change to a file the code identity
  reads, and reports in how many of the recorded runs each row was met. No
  count of those runs is an acceptance criterion, since what a session does
  in a live run is no function of the tree
  ([how work runs](14-how-work-runs.md#2-what-a-criterion-is)). The order's
  criterion is that the handoff's receipts are on file and that the judge,
  given each stored recording again, returns the rows the receipt holds. A
  run in which the session starts a tool after a stop is named on the
  handoff's first lines, in the release's notes and first in the pull
  request's body, and so is a series that ends with fewer than three runs
  started on the terminal. Budget three signed-in Claude Code terminals on
  disposable starters. Each dispatch has up to six attempts to obtain three
  starts, and restarting the recorder or changing the code spends from that
  same allocation. A verification and a final review start no session.
  [Attempt accounting](../evidence/WO-342/decisions.md#wo-342-d025 "Core evidence")

  At `xhigh`, WO-342's three-terminal series used 0 h 3 min (3.06 minutes)
  and 680,616 tokens at `claude-fable-5-2`. At `claude-opus-5-5` the
  measured series ranged from 0 h 2 min (1.73 minutes) and 550,330 tokens
  to 0 h 7 min (6.85 minutes) and 1,587,558 tokens. Across those series,
  times from a delivery's model request to first displayed words ranged
  from 1.549 to 17.728 seconds.
  [terminal measurements](../evidence/WO-342/decisions.md#wo-342-d020 "Core evidence")
  [earlier series](../evidence/WO-342/decisions.md#wo-342-d015 "Core evidence")
  [first repair sample](../evidence/WO-342/decisions.md#wo-342-d026 "Core evidence")
  [Earlier handoff sample](../evidence/WO-342/decisions.md#wo-342-d028 "Core evidence")
  [Final handoff sample](../evidence/WO-342/decisions.md#wo-342-d032 "Core evidence")

  Four Opus 5.5 series at `max` each used 0 h 7 min or 0 h 8 min
  (7.14 to 7.66 minutes) and 819,922 to 898,593 tokens. Where words
  appeared, the waits were 5.974 to 81.332 seconds. In three of the four,
  one delivery had no displayed words before the next. One Fable 5.2 series
  at `max` used 0 h 13 min (13.12 minutes) and 1,045,915 tokens, with waits
  of 19.214 to 210.779 seconds.
  [Max-effort measurements](../evidence/WO-342/decisions.md#wo-342-d031 "Core evidence")
  [Third verification's series](../evidence/WO-342/decisions.md#wo-342-d030 "Core evidence")
  [Fourth verification's series](../evidence/WO-342/decisions.md#wo-342-d035 "Core evidence")
  [Max-effort series with the length named](../evidence/WO-342/decisions.md#wo-342-d038 "Core evidence")
  [Fable 5.2 series at max](../evidence/WO-342/decisions.md#wo-342-d040 "Core evidence")

  Give the minutes, tokens and observed seconds for the order's runs.
  Seconds measure latency and set no pass threshold.
- A criterion names the behavior a host's configuration form must give (the
  admitted command, the removal at close) and cites the published host page it
  was read from; the form itself (a settings key, a marker, a rules file) is
  the executor's, read from that page at execution
  ([2026-10-19 pass](../planning/passes/standard-pass-2026-10-19.md)).
- A criterion that settles a boarded row by a case that fails without the fix
  names the control, the case run with only that row's fix reverted and
  recorded with both arms' exit codes in a replayable file; a case that also
  passes at the base, or with the fix reverted, settles nothing
  ([2026-10-20 pass](../planning/passes/entropy-review-007-2026-10-20.md)).
- An order that changes which commit a lifecycle step computes from (a base, a
  merge base, a revision) names every reader of that field across `scripts/`
  and `packages/` in its Observed gap, each kept or moved with its reason
  ([2026-10-25 pass](../planning/passes/fork-returns-and-review-lint-2026-10-25.md)).
- An order that adds recurring work to a gate, a hook, a prune or a close names
  that work's measured cost before and after, in its Cost line and its
  decisions, from a close's step timings or `plan conditions`; a cost that is
  not measured is `unknown`, never assumed cheap
  ([the 2026-10-28 pass](../planning/passes/document-contract-and-release-close-2026-10-28.md);
  WO-236-D025).
- No order, seed, role text or command the kit ships looks for, asks the
  version of or calls an agent harness or model provider the instance has not
  elected. Claude Code is the default host and the only one a new instance
  has; another is used when the instance's configuration elects it or the
  operator's dispatch names it, and an instruction to inspect every harness
  installed is the defect this screen names (operator direction, 2026-11-09,
  ignored capture SHA-256
  `5f21df63b6d668b25ea93859af6a87396d5afed9c5d11d6ef34d1e27e54ee50f`;
  [WO-275](../work-orders/WO-275-a-new-instance-starts-on-claude-alone-and-tells-its-operator-what-to-type.md)).
- An order that adds or tightens a refusal keyed to a host property (a
  tool's version, a platform, an account) names every host the record shows
  running the kit, this repository's and each one an instance's block or the
  operator states, and what the refusal does on each. A refusal that would
  stop a host the record shows is not filed on an instance's ask: the host
  under the ask is the requirement, so the order makes the kit work there,
  or it carries the operator's word that the host is dropped. WO-258
  declared a Git floor of 2.40 on an instance's ask whose own evidence was
  a work laptop on Git 2.31, and v0.121.0 refused that laptop at every gate
  ([the 2026-11-08 pass](../planning/passes/git-2-31-support-and-fork-returns-2026-11-08.md);
  [WO-260](../work-orders/WO-260-the-kit-runs-on-git-2-31.md)).
- An order adds no stop that an instance's owner cannot lower. A refusal,
  a failing check or a fixed figure an order adds is named in its Release
  classification line with what it protects. In an instance it advises and
  the work goes on, unless it keeps the owner's work or private material
  from loss or exposure that cannot be undone; either way it has a setting
  the owner can change. A time limit on a gate's path is a row of the
  kit's table of limits. Core's own gate may gain a stop, since a stop is
  core's discipline for building the starter
  ([the 2026-11-16 pass](../planning/passes/the-kit-stops-no-work-2026-11-16.md#what-a-stop-protects-and-where-it-belongs),
  whose census counted 139 stops, 133 of them shipped to an instance and
  19 that an instance could lower).
- A step's check is one case, run alone under the bounded wrapper, or a
  read of a command's output; no step asks for a suite run. WO-281's
  executor ran its order's per-step suites one at a time, sixteen runs and
  74 minutes of gate time, while its role text said that a focused run
  never precedes the complete run
  ([WO-281-D019](../evidence/WO-281/decisions.md#wo-281-d019--the-operators-word-on-the-time-the-focused-suites-run-one-at-a-time-had-taken-longer-than-a-complete-run-the-rest-go-into-the-one-complete-run);
  [the 2026-11-16 pass](../planning/passes/the-kit-stops-no-work-2026-11-16.md#the-critics-record)).
- A criterion states one behavior and the command that shows it. A second
  behavior is a second criterion. Where the behavior is a decision over a
  closed list of states, the criterion gives the list as a table and
  nothing else. What the executor may change by decision stays out of it:
  the name or place of a test, the words a command prints beyond what its
  reader must be told, the form of a record. Of the eleven criteria that
  had ended waived or defective by 2026-11-18, eight failed on one clause
  while their other clauses held
  ([the 2026-11-23 pass](../planning/passes/the-kit-keeps-working-2026-11-23.md#the-criteria-that-ended-unmet)).
- A criterion that claims something of every member of a set names the
  members, in the order or in a list a step writes, or names the check that
  fails closed on a member it cannot place, and it says that a member found
  later is a follow-up. WO-288's criterion 23 claimed a property of each
  time limit the kit ships outside the gate path, and ten of its first
  eleven verifications each returned it at a site the one before had not
  named
  ([the 2026-11-23 pass](../planning/passes/the-kit-keeps-working-2026-11-23.md#why-wo-288-did-not-converge)).
- No criterion holds that existing cases pass unchanged. It names the
  behaviors that must still hold and the criterion that changes any of
  them. WO-287's criterion 4 held the nine refusals' cases unchanged while
  its criterion 10 removed a sentence one of those cases asserts word for
  word, and the verifier recorded it defective
  ([the same pass](../planning/passes/the-kit-keeps-working-2026-11-23.md#the-criteria-that-ended-unmet)).
- A criterion that an operator's direction adds to a running order is read
  against this list by the session that amends, before `amend-order`
  records it. The eight criteria of WO-288's Part F were added in
  execution and passed no screen, and eight of that order's first eleven
  verifications returned one of them, criterion 34
  ([the same pass](../planning/passes/the-kit-keeps-working-2026-11-23.md#why-wo-288-did-not-converge)).
- A pass counts an order's criteria before it files. No order of ten or
  fewer criteria filed since 2026-11-08 took more than three verifications;
  the three larger ones, of 27, 41 and 133 criteria, took three, at least
  eleven and seven. An order of more than ten says in its Recommended
  placement why one verification can hold it
  ([the same pass](../planning/passes/the-kit-keeps-working-2026-11-23.md#why-wo-288-did-not-converge)).
- Whether a criterion can be settled is judged by the planner and the
  refuter, and the operator is not asked to work a criterion out. Until
  the refuter's own judgment covers the criteria (WO-295), a pass has every
  order it files or changes read by the criteria review,
  `npm run worker -- review --kind criteria --subject planning`, before its
  refutation; it applies what the review finds and records each finding
  with what was done in its document. At the second failed judgment the repair uses the two-worker re-cut and amendment described in Verification review and attack
  ([the same pass](../planning/passes/the-kit-keeps-working-2026-11-23.md#who-judges-a-criterion)).
- Five defect classes
  ([the 2026-11-01 pass](../planning/passes/fork-blocks-close-residue-reviews-criteria-desktop-opt-in-2026-11-01.md)):
  a criterion states a behavior observable on the uncommitted candidate by a
  named command, and a count, a ceiling, a cost, a duration or a token figure
  is a Cost line or a decisions record, never a criterion's subject
  (bookkeeping); a judgment the kit makes at a later phase, the final review's
  clean subject or the release close's clean and undeclared-material
  judgments, stays with that phase, and a clause that reads `HEAD` or a commit
  range for the order's own changes before the final review's commit checks
  nothing (later-phase); a criterion that reads data names where it exists at
  the base or which step creates it (absent-input); a criterion that depends on
  a host, a service or an operator account names its fallback evidence, and
  what a model or a host does in a live session is evidence an order records
  and reports, never a count a criterion asks for
  ([how work runs](14-how-work-runs.md#2-what-a-criterion-is))
  (host-behavior); and the criteria are read against each other and the
  non-goals for a pair that cannot both hold (contradiction). These are the
  classes by which a verifier or a final reviewer records a criterion
  defective with `npm run resume -- defect`.

`npm run work-orders -- index --check` prints `criteria advisory: WO-NNN
criterion N: <what matched>` for each criterion of an active or open order
whose wording often marks one of those classes: a number followed by a unit
(`s`, `ms`, `min`, `h`, `bytes`, `KB`, `MB`, `GB`, `tokens`, `USD`, `%`)
or a dollar amount (`$5`), a median, ceiling, budget or cap beside a figure,
`HEAD`, `git log`, a `..` or `...` revision range, or the phrases "after the
review gate", "at release close" and "after the final review". An advisory
refuses nothing, because a figure can rightly name a record and a regular
expression over prose is a screen, not a judgment: the planner reads each
line before filing. What the check does refuse is an open order whose
criteria list the reader cannot read whole, naming the order, the line and
the remedy ([WO-276-D175](../evidence/WO-276/decisions.md#wo-276-d175--a-criteria-list-the-parser-reads-as-shorter-than-written-is-refused-by-every-reader-of-it-and-never-returned-shorter)). `plan check` returns the same lines as its `criteriaAdvisories`, and
`npm run test:docs` relays them from its passing `index` task, as it relays
`ADVISORY` lines. `plan check` also returns `preflightAdvisories`: one
`preflight advisory: WO-NNN names <file> in its execution plan, which the
<suite> suite's declared sources hold; its Preflight field does not name that
suite` for each
machinery suite whose declared sources hold a file an active or open order's
execution plan names and whose name the first paragraph of the order's
Preflight field, the one the lifecycle reads, leaves out. A source holds a
file as the runner reads it for a changed file: the file is the source or
begins with it, since a source may be a directory or the stem of a family of
files. Any code span of the plan without a space can name a file, and a plan
whose label runs onto a second line is read as well. The structural rows
are left out, since every run makes them, and so are the suites that check
generated records, since no selection runs one. It refuses nothing, a table
it cannot read included, which it reports as `preflight advisory:
unavailable`, and the planner reads each line before filing
([WO-276-D109](../evidence/WO-276/decisions.md#wo-276-d109--part-r-opens-on-checkpoint-50-the-sites-that-compare-an-orders-number-with-one-of-cores-the-readers-of-what-the-part-moves-and-the-two-gates), [WO-276-D112](../evidence/WO-276/decisions.md#wo-276-d112--part-r-as-built-the-predicate-at-ten-sites-a-withdrawal-as-an-orders-first-event-a-register-judged-as-it-is-left-a-known-issue-disposed-the-preflight-advisory-and-the-re-task-and-capture-rules)). `plan failures` counts the defect records by class, and a
pass that reads one re-reads this list (WO-249). A release's Read before
upgrading is also screened: it asks an instance to read, never to edit a
closed record by hand. A new or tightened kit check must admit records the
previous release admitted, or the release is held; the `instance-history`
suite checks that compatibility before release (WO-232). Order size
[2026-10-13 pass, operator direction](../planning/passes/standard-pass-2026-10-13.md): the 2026-09-08 cut (one seam and one outcome per order,
split again above four hours) was a correction for its time and no longer
binds. The binding cost is now the full gate run and the fixed cycle every
order pays (activation, verification, final review and release close). A
pass weighs filing a chain of orders on one subsystem, whose members would
run one after another, as one order with one outcome. That order pays the
cycle once and owes one live feedback episode and one re-mint where any part
owes one, against a larger first verification. Unrelated subsystems are not
bundled to save runs. Each order names its Preflight line. Parallel orders stay the aim
where they pay (operator direction, 2026-10-13): two orders run side by side
when their surfaces are disjoint, no hard edge joins them, and the operator
will run both at once. Final review reuses the passing complete row at the integrated code
identity and pays a fresh run only when the identity changed (§Preflight
before the full gate; WO-221 D017 restored this reading on 2026-10-18); a
pair whose second member integrates a sibling that moved its identity
therefore pays one fresh run at final review, which WO-078 measured at 22.9
minutes. That is less than the implementation a pair overlaps (median 72.9
minutes).
Serial order is a pass's reading of its evidence, never a standing rule.
Reopen the order-size rule when the full run's median falls to half its 24.9
minutes, or when merged orders fail first verification more often than the
five-of-eight baseline (the 2026-10-13 planning document, §12).

A planning pass never activates, implements, tags, publishes, merges, edits
immutable evidence, or reopens a decision without its stated evidence or
operator direction. A planning pass also
never certifies its own direction: the refutation receipt is the pass's
independent verification, on the same implementer-is-not-verifier rule that
governs code, and the 2026-09-06 redirect records what a pass without one
produced. A code or configuration
change it identifies becomes a work order or a named boy-scout item for the
next activation. Its output lands through the ordinary pull request from a
planning branch, since `main` requires one; the `:memo:` title rule applies.

### The queue form

The form is retired on the merge of the planning pass of 2026-11-25: no
pass files an order with parts, and what the operator combines is planned
from its end as one design
([how work runs](14-how-work-runs.md#4-how-the-queue-runs)). This section
stays while WO-288, the last order in the form, is open; WO-315 removes it
and the code that serves it once that order is closed or withdrawn.

A pass may file several queued orders as the parts of one order, under
one activation, one verification, one final review and one release. The
operator made it a form a planner can choose on 2026-11-16
([the 2026-11-16 pass](../planning/passes/the-kit-stops-no-work-2026-11-16.md#the-queue-form-what-wo-276-showed)).
WO-276 was the first such order, and WO-287 and WO-288 are the second and
third. The rules below come from the operator's own messages as WO-276
ran and from that order's record, read in
[the study the pass kept](../planning/passes/the-kit-stops-no-work-2026-11-16-wo-276-form-study.md).

**When it fits.** The queued orders would run one after another, each
paying its own cycle, and they share files or the editions they re-mint.
Three things keep an order out of it. Something is waiting on it: one
release means nothing ships until the last part does, so an order an
instance is stopped on is filed by itself, ahead. Another part consumes a
contract it changes, as a shared reader's rewrite did inside WO-276: that
order goes alone and first. And the whole would be more than one
verification can hold: a queue is cut into two or three orders of the
form, what is needed soonest first, before it is filed as one of many
parts.

The first of these holds while the order runs as well. What an instance
is stopped on is never added to a running order as a part, since it then
ships only when every other part's criteria hold. It is filed by itself
and placed ahead
([the 2026-11-23 pass](../planning/passes/the-kit-keeps-working-2026-11-23.md#why-a-session-stops-and-asks)).

**How it is filed.** Each absorbed order stays a file, as an umbrella
record, and its design, observed gap, plan and known issues are read from
there. The queue order holds a frame: the parts in order with the reason
for that order, the rules it runs by, what each part differs in from its
record, every part's criteria restated under the part's letter, one
Preflight line, and whatever the frame adds of its own. It holds two to
eight parts, each about the size of an ordinary order. After filing, the
index check's count of its criteria is compared with the list's last
number.

The queue order's Cost and Non-goals state every part's in full, since
the planning subject, the cost table and the refuter read the sequenced
order and not the records it absorbs. Its typed dependencies name every
order whose output a part consumes.

**How it runs.**

1. The parts run in the order given, and a part others lean on comes
   first. After a part the executor regenerates what it changed, and the
   next part is written against the files as that part left them.
2. A part ends on its steps' cases, each run alone; on the suites that
   hold what it changed, at most three, found by searching the tests and
   fixtures for every wording, pin and list it changed; with what it
   regenerates clean, its write-backs passing the document check and the
   terms screen, a checkpoint made, its two readers launched on that
   checkpoint and the standing file rewritten, naming the readers still
   out. No part has a ladder of its own.
3. Two readers go out on each part's checkpoint, and the next part does
   not wait for them: one combined reviewer over the part's change, and
   one reader over everything changed so far. Their findings are judged
   as they come, and all of them before the ladder at the end. No
   reviewer runs on a clock.
4. The critic of conduct runs on a clock, from one interval after a
   dispatch begins until that dispatch's passing run. Nothing waits for
   it, and its report goes to the operator whole before it is answered.
5. The whole change is read by a full ladder once, at the end, and then
   run in full. An order of more than four parts names one midpoint for a
   complete run.
6. The standing file says where the work is and carries no forecast. It
   is rewritten at each part's end and whenever a session stops of its own
   accord. A session that the operator tells to stop, pause or wait calls
   no tool and gives the standing in its answer
   ([Discipline](#discipline)). A session may end at a part's boundary.
7. A defect met beside a part's change is fixed in the order; what cannot
   be settled is boarded and does not hold the order. A part's write-backs
   touch only its own sections, and the end reads every changed standing
   section whole.
8. The executor states the bound the order needs once, at its start, and
   records the operator's acceptance; it does not ask again part by part.
9. The first verification and the final review read with one worker for
   each part and one for what the parts share, and then send workers over
   whatever those left unread. A verification that follows a repair reads
   as any re-verification does (§Verification review and attack): it reproduces the latest report's blocking findings, re-derives the
   criteria whose surfaces the repair changed and carries the others with
   their evidence. That bounds what it looks for and not what counts: a
   defect it meets elsewhere that breaks no criterion is a follow-up, and
   one that shows a criterion unmet, or that the change breaks on a
   supported input something `main` did, blocks
   ([the 2026-11-23 pass](../planning/passes/the-kit-keeps-working-2026-11-23.md#why-wo-288-did-not-converge)).
10. A part can be cut on the operator's word without rewriting another.
    The cut amends the queue order, makes the part's record an open order
    again by removing its umbrella label and its typed `superseded` entry,
    gives it an entry in the sequence and regenerates the index. When two
    verifications have returned the same criterion, the executor weighs
    the cut and the amendment of that criterion against a third repair,
    and says once, in its handoff message, which it recommends and what
    the order would keep and lose, with an amended criterion written out.

The workers, the critic's interval and any midpoint are the order's to
state. In this repository the critic on a cadence is on for an order of
this form by core's own election, on the worker the operator named; an
instance elects its own. The executor's role
text gives an order in parts a ladder for each part, and a queue order's
own text is the one to follow; WO-315 removes that text with the form.

### Paired passes and the synthesis pass

A planning pass runs by one of three routes (operator direction,
2026-10-31, the fourth mid-turn message of that day's planning dispatch,
captured in ignored intake with SHA-256
`82dd33e4ea5ed1aa36e2bac3b6f785e8eb0270c6f4a48b22d9570bf5efa34293`): the standard pass as
the parent section describes it; the paired routine below; and a reviewed
standard pass, which after committing its subject and before `plan refute`
runs the executor's three reviewer types (the criteria adversary, the
design improver and the consistency reviewer, §Discipline) as Codex workers
at the Codex pin, integrates their findings at the pass's judgment, records
the counts in its document as `self-review: found N; fixed N; recorded N`,
commits, and refutes the integrated subject; the reviewers are the pass's
own self-review and never replace the refuter. The criteria adversary of a
planning subject reads the operator's dispatch and answers item by item
where each was acted on or reviewed (the operator's item 15 of 2026-11-03):
`npm run worker -- review --kind criteria --host codex|claude --subject planning --capture <file>`
gives it the ignored dispatch capture. Return one typed `items` row for every
assigned ID, with its disposition, location or reason, and a separate note
(§Review helper and round reports). The helper's planning
lane is named by the pass's branch, so a pass that crosses midnight and a
second pass on one day each run their own round 1 through it
([WO-255-D002](../evidence/WO-255/decisions.md#wo-255-d002--the-planning-lane-is-the-branch-and-a---since-round-1-starts-a-ladder-of-its-own),
[WO-255-D026](../evidence/WO-255/decisions.md#wo-255-d026--a-planning-lane-is-the-branchs-name-escaped-so-it-decodes-back-to-one-branch);
[the 2026-11-03 pass](../planning/passes/recurring-failures-and-queue-drain-2026-11-03.md)). The reviewed route's first
run is the 2026-10-31 pass
([the planning document](../planning/passes/kit-guide-home-fork-block-and-drive-returns-2026-10-31.md)):
three `codex exec` workers of 4 to 6 minutes each returned twenty findings,
fifteen distinct, all integrated before the refutation. WO-244 carries the
label (`planning: standard pass, reviewed`), the `plan review` helper with
its canonical briefs, and the role text; until it lands this paragraph is
the rule and the planner carries it as text.

Operator direction, 2026-10-30 (the fourth, fifth and sixth messages of
that day's planning dispatch, captured in ignored intake with their
digests in the planning document's first section): the standard pass runs
as a routine of three dispatches. First a `planning:` pass on the Codex host
(GPT Astra), then the same dispatch, word for word, on the Claude Code host
(Fable), each blind to the other, then a synthesis pass that takes the best
of both. The operator writes the host into the dispatch line as a label,
`planning: standard pass, gpt` or `planning: standard pass, fable`, and
starts the synthesis by hand with `planning: synth pass`; the label records
intent, the host is whatever CLI the operator opened, and a pass whose label
names the other host stops and says so.

A paired pass is blind: it does not list branches or pull requests, fetch,
read another `planning/` branch or open its pull request, and it reads no
ignored local file whose name carries that day's other pass; it says in its
document what it did not read. Both passes allocate ids from the same
counter, so two blind passes file the same `WO-NNN` ids and the same receipt
number under different filenames and hashes; that collision is expected and
is the synthesis pass's to resolve, never a reason to renumber mid-pass.

The synthesis pass runs in the second session after its own receipt is
filed, on the operator's word, so it keeps the context of its own pass;
the operator may open it as a separate session instead, and the dispatch
works in either. It lifts the blindness, reads both branches and both pull
requests against the records, judges each item by the same evidence
standard it applied to its own work, names its own errors where the other
pass was right, chooses one branch as the base (the one whose orders are
more concrete is cheaper to fold into than the reverse), folds the other
pass's stronger points into the base's orders and documents with their
provenance named (the other branch and pull request), re-judges the changed
subject with one fresh refuter and files the new receipt on the base branch,
pushes, and closes the other pull request with a comment naming the
synthesis; the losing branch is never merged and its receipt stays on it.
The first run of this routine is the 2026-10-30 pass
([the planning document](../planning/passes/node24-features-config-plan-first-no-work-stream-2026-10-30.md)):
the Codex pass opened #256, the Claude pass opened #257, and the synthesis
ran in the Claude session on the operator's direction. WO-244 carries the
machinery (the dispatch labels and host check, the blindness refusals, the
pair record and the synthesis helper); until it lands this paragraph is the
rule and the roles carry it as text.

### Retained planning follow-ups

The pending feed is returned by `plan start`; `npm run plan -- followups`
reopens it. Follow `next` for more rows and use `--show <FUP-id>` to inspect one
record. Changed items, explicit open items and deferrals precede the untriaged
migration. Unchosen items persist; allocation, deferral, rejection and duplicates
retain reasons and source history. New nominations use formal candidate headings
or sourced decision records and sync in the same pass with `npm run meta`.

`followups --touching [<path or WO-NNN>…]` lists the pending rows whose text
names a changed or given path or an order: the planner runs it before filing
an order, completion advises the executor with the count and the rule, and a
pass retiring closed orders names them; each use ends in a recorded
disposition, and the final review disposes a listed row whose seam the change
opened or whose condition occurred and leaves a row it only matched as it is.
`--export <file>` writes every pending row whole and `--apply` takes a batch
under one revision.

Read the [follow-up procedure](../planning/followups.md) when recording a
choice or reconciling a source change. The metadata and document gates check
freshness; executor deferrals need a checked public FUP destination. Because
the identifier is minted by the collector, run `npm run plan -- followups
--sync` after recording the decision and before disposing the queue item onto
it; WO-064 D011 and WO-152 D011 record the advisory that disposing first
leaves. Neither the
feed nor a disposition grants work-order activation authority. A close
that writes a follow-up instead of fixing in place hands it to the next
planning pass, which reads each such row against its record and allocates
it to the order that owns its file or declines it with its condition; the
2026-11-03 pass read the eighteen its eight closes had written, allocated
twelve to the orders it filed and declined three, and left the historical
deferred rows as navigation under the rule above
([the 2026-11-03 pass](../planning/passes/recurring-failures-and-queue-drain-2026-11-03.md)).

## Research and guided-operator work orders

Operator decision, 2026-09-17 (the vision-into-use planning pass, from the
2026-09-16 guided-operator ideation and the operator-endorsed brief of
2026-09-17). Not every valuable order begins with a known implementation or
ends with the hoped-for result. A research order investigates a question
whose answer changes a decision; a guided operator order reaches a setup or
result with the operator's participation. Both use the ordinary work-order
file, lifecycle, evidence directories, verification and final review; no
kind field, transition or command is added. WO-027, WO-044 and WO-053 are the
existing practice this section names.

1. The Objective states the question or hypothesis and the decision it
   informs. The Design states the setup, the permitted effects, a bounded
   budget (attempts, wall-clock, tokens where the harness reports them) and
   the stopping conditions. The acceptance criteria are method criteria: the
   artifacts, their `observed`/`blocked`/`unavailable`/`ambiguous` labels,
   provenance, budget adherence, and an outcome reported as exactly one of
   `ready`, `negative` or `inconclusive`. A criterion never requires that
   the experiment find a winning approach; it requires methodological
   completion and honest reporting.
2. A guided operator order names the operator's steps; the agent proposes
   the next step from observed results, keeps unexecuted proposals distinct
   from observations, preserves progress across sessions, and closes in one
   of two ways: the declared check passes, or a failure artifact records the
   attempted path, the observed errors, the ruled-out causes, the remaining
   blocker and the next useful action or reopening condition. A failure
   artifact discharges the investigation and never marks the setup as
   achieved. An environment limitation is distinguished from a DotLn defect.
3. The execution record's first sentence names the outcome class. A
   `negative` or `inconclusive` outcome closes a research order and
   satisfies no implementation or live-proof criterion; a research outcome
   is planning evidence, never a capability level (the capability table's
   rule that only real workflow evidence promotes stands). An order whose
   criteria require an observed successful capability keeps its own rule
   that a failed run does not close it. The typed dependency graph
   expresses closes, not outcomes, so an order that requires a `ready`
   outcome of a research order says so in its activation preflight and its
   first criterion, and an order that may proceed on doubles while a live
   row is unavailable says that instead (WO-138 and WO-110 are the two
   forms, 2026-09-17).
4. Experimental code lives under `scripts/probes/` or the order's evidence
   directory, carries tests proportionate to its risk (the existing rule for
   ideation helpers), is reviewed as code, and is promoted into supported
   product code only by a separate implementation order that cites the
   receipt.
5. Live model evaluations and live harness launches run under explicit
   `probe:` or `evidence:` commands, or a probe script invoked by path with
   its exact command named in the order, never inside `npm test`; add an npm
   alias when a second order reuses the probe (planning decision 7,
   [2026-09-19](../planning/passes/outstanding-cleanup-2026-09-19.md#5-decisions-of-this-pass)). Deterministic
   adapter and protocol tests stay in the gate. A change to the transport,
   the tool or output protocol, the model artifact or quantization, the
   runtime's version, or authority behavior triggers live requalification,
   recorded as a dated discovery row. Live local inference runs when no
   product gate is running on the host, because the gate bands are timing
   evidence.

6. A research order that studies one area of a registered repository
   delivers that area's note beside the repository's profile
   (`docs/repositories/<id>/<area>.md`). Its block names the target paths
   the note covers and the target commit that was read; its prose states
   each rule the area follows with the file that shows it, the exceptions
   found and what is unknown. The order's Design bounds what it may read
   and spend, its handoff records what was not read, and no step reads the
   whole target. The document gate judges the block's two fields and
   nothing of the prose, and each later order on that repository is
   briefed with the note and the commits that have touched its paths since
   ([decision](../evidence/WO-276/decisions.md#wo-276-d086--part-l-as-built-area-notes-beside-a-targets-profile-read-by-the-document-check-and-the-briefing-and-one-sentence-in-three-roles);
   the kit guide's [§Planning in this instance](../KIT.md#planning-in-this-instance)
   gives the recipe).

The verifier judges method and honesty; the reviewer judges the decision
packet and whether a speculative result was presented as settled.
[WO-136](../work-orders/WO-136-authority-enforcement-boundary.md),
[WO-137](../work-orders/WO-137-local-runner-readiness.md) and
[WO-138](../work-orders/WO-138-local-model-role-qualification.md) are the
first orders written to this section; the
[planning document](../planning/passes/vision-into-use-2026-09-17.md) §5 records
the alternatives declined. Reopen when an index consumer needs the outcome
typed, or when a research order is cited as a capability.

## Workflow closeout and releases

Release close first checks prerequisites and synchronizes main for a real
close. Release surfaces, tag conflicts and required authentication refuse before
runtime preparation. Before loading any built module, including writer release, its entry
prepares stale or missing runtime in a child process: the source build in core,
or verified carried-runtime preparation in a kit. Source/output freshness and
installed runtime pins determine whether preparation is needed. Later close
steps assert that preparation held; they do not rebuild after imports have
cached the old compiler. A preview retains its isolated runtime for the
prospective revision.

After worktree and branch cleanup, release close prunes only the closed
order's own roots: those its worktree's ledger registered, which the close
captures before it removes the worktree, and the order's integration stashes.
This checkout's other registered roots, other orders' retained lanes and the
system temporary directory are the host-wide remainder, which `plan start`
prunes and `harness prune --apply` removes on demand; while a gate holds the
host lanes `plan start` prints the read-only census instead. The close's
summary prints `removed N; remaining M`; a `Prune scope:` line that counts the
order's roots it removed, those their records keep and those left unjudged or
unremoved, and names plan start's prune and `node scripts/harness.mjs prune
--apply`, which finishes every remainder at once, host-wide and without a
budget; and a `Close steps:` line with each step's active minutes. The
record's `prune` step row carries `removed`, `remaining` and `stoppedAt`.

The prune at `plan start` and at the close is a bounded step under
`prune.startBudgetMs` in `docs/control/budgets.json`, 1,800,000 ms (0 h 30
min) when unset and unbounded when null, so routine cleanup finishes in the
run that starts it unless a backlog outlasts thirty minutes
([decision](../evidence/WO-253/decisions.md#wo-253-d038--the-operator-keeps-the-budget-at-thirty-minutes-and-the-verifiers-edits-are-undone));
a value the budgets reader refuses leaves the default, and the command prints
an advisory saying why. The temporary roots go first.
Their listing asks the budget once every 64 entries, so it always lists its
first batch and never reads more than one batch past a spent budget; each root
is then judged and, in an apply, removed on that judgment before the next is
read, parents first, the first root having the smaller of the budget and one
second even when the budget was spent before it. The snapshots, advisories,
claims, caches, lanes and stashes follow with what the budget leaves, each
asked about the budget before it is judged and before it is removed. Every
walk, byte inventory and deletion of a candidate also asks it as it goes:
before each directory it lists and each entry it reads or deletes, a planned
snapshot's, cache's or lane's permission walk and deletion included, and
before each tree listing and each batch of 32 objects of a stash's inventory,
so one large root or stash cannot hold the step past it
([decision](../evidence/WO-253/decisions.md#wo-253-d039--every-walk-and-deletion-of-a-planned-tree-asks-the-budget),
[decision](../evidence/WO-253/decisions.md#wo-253-d041--round-1-the-stash-inventory-asks-the-budget-and-the-verifiers-dispatch-lines-are-corrected)).
A shell claim's retirement and a stash's drop, each a few fixed steps that
must finish together, are asked about once, before they start. An item cut short stays as `budget`,
a root with its owner record, and the report names what was removed, how many
items remain unjudged or unremoved, a preview's candidates among them, and
where the budget stopped it. The command goes on. `harness prune --apply` sets
no budget and finishes the remainder; a stopped prune resumes where it
stopped, and the ledger's retirement waits for a prune that finishes, as that
prune's closing bookkeeping, which the budget does not bound
([decision](../evidence/WO-253/decisions.md#wo-253-d014--the-bounded-prune-judges-the-temporary-roots-first-and-its-listing-stays-inside-the-same-budget)).

A prune reads the host process table once and passes it to every
owner-liveness judgment. It reads a worktree's writer only for a root that
worktree can protect, once for each second of judging, since a live writer's
view lists the process table itself; the plan reads the checkout's writer once
and each pre-delete check once more, advisories and shell claims check their
owners one by one, and an apply's host-lane lease registers the prune's own
process from one reading of its own. A kit-owned root of class
`gate-fixture`, `warm-fixture`, `worker-capture` or `session-scratch` is judged
on its owner record (token, inode, class, outcome, `endedAt` and retention)
with no file read: only a root its record lets go is walked, for the owned
roots nested in it, and its bytes are measured by the removal's own walk, so
a preview counts it unmeasured. The byte inventory, the SHA-256 of every
regular file, is kept for what the kit keeps a proof of: a `closed-journal`
root past its window, whose proof the prune writes beside the order's lane,
outside it, before the root goes, and a retained lane, stash, snapshot,
advisory or cache the plan will delete. A root the plan retains, including one
whose record is missing or malformed, is never read, and a lane it retains
reads only its usage copies. Each removal names its proof in the report as
`record`, `inventory`, `legacy` or `remains`, and the report counts the
process tables, writer views and byte inventories it read. An entry inside a
kit-owned root that its owner cannot read, a directory without owner read or
search permission or a file without owner read, is granted `u+rwx` or `u+rw`
by an apply: by the judgment's walk, which puts its grants back when it keeps
the root, and by the removal's walk, after which a closed journal's proof is
taken. An entry the owner cannot repair keeps its root with reason
`restricted-entry` and the entry's path, an owner record its owner cannot read
keeps its root by the record's path, and a journal whose bytes cannot be
proven keeps its root with reason `byte proof unavailable`; none of these
stops the prune or the close ([decisions](../evidence/WO-253/decisions.md)). Kit update preview's census is
limited to its repository, and session completion removes only its own
scratch and dead captures
([decision](../evidence/WO-239/decisions.md#wo-239-d020--resolve-the-integrated-reviews-and-state-the-global-walk-as-built),
[home of the routine prune](../evidence/WO-237/decisions.md#wo-237-d005--plan-start-is-where-expired-roots-outside-every-close-leave)).

Before release close removes an order's worktree, what its sessions recorded
moves into main's retained lane for the order,
`docs/control/local/retained/<WO>/harness/`: the session journals and other
`*.jsonl` logs, the session `*.json` states with their per-session sidecars,
the gate index `checks.json`, and `suite-success/` and `deadlines/`. Gate
captures (`runner/`, `check-history/`, `check-output/`), `targets/`,
`excludes/`, the writer, the started markers and every link stay and fall with
the worktree or their own classes. The lane is ignored local material, never
committed, and an owned root of class `closed-journal` whose window the operator
owns in the budgets file's `retention` (seed 720 hours; `null` keeps; `0`
removes at the next prune). The prune judges it as it judges every owned root,
names its class in the report, and keeps the order's retained lane while it
remains; the lane admits only the entries a close moves into it. The move runs
under the writer lock after every other removal check, and the cleanup row and
`release-close.json` record `journals: { lane, files, bytes, outcome }`. A
rename across volumes copies and then removes; any other failure is the close's
cleanup blocker: the worktree stays, the row records `journals.outcome: failed`
with the error and the retry command, and the published release is untouched.
A retried close merges into the existing lane: a log appends, the gate index
takes the union of its rows, an identical file is dropped and a differing state
keeps its earlier bytes beside the newer one. `plan failures` counts a closed
order's denials, interventions and stops from its lane, and
`harness usage <session>` reads a closed session there, naming the lane as its
source ([decision](../evidence/WO-237/decisions.md#wo-237-d001--a-closed-orders-journals-move-into-its-retained-lane)).
The close's dry run previews the same candidates within its scope. `release-close.json` retains
`prune.candidates`, `removed`, `retained` and `blockers`. A refusal is a cleanup
blocker with the same close retry command. Global apply shares the host lane
lock and refuses while any gate holds lanes, naming it. Two orders may continue
in parallel worktrees: a live or uncertain owner, sibling writer, live gate or
lane protects its roots, and a completed integration drops only its own stash.
An observed removed repository has no active gate to pin its expired fixtures;
unavailable observations still retain them. A nested cache or coordination root
with a checked containing lifetime ends with that fixture, subject to liveness
and retention, including null policies. An independent cache keeps its freshness
protocol and independent coordination keeps its owning protocol.

Final review publishes the reviewed work-order branch and PR; the operator
retains merge authority. After merge, update main first (`git pull --ff-only`
in the main checkout); `resume: release close` then authorizes the
exact helper command printed by `resume release-close` in main or `worktree publish`.
Run main's helper with main as the working directory; retries use the same
updated main after the subject is removed. A phrase typed in main before the
merge reaches it is journaled as a pending release-close dispatch with the
role resolved, since main holds none of the merged order's records yet: the
first admission admits the merged order's exact helper, and the helper, dry
run included, fast-forwards main and records the dispatch through `npm run
resume -- release-close --work-order WO-NNN` from the session's pending row,
which then keys every later admission; nothing is retyped
([decision](../evidence/WO-258/decisions.md#wo-258-d007)). When main's status
still selects an earlier closed order, the phrase records that order's
dispatch and also stays pending. Admission stays with the recorded order, so
the merged order's helper goes to host permissions. Its close then records
the merged order's dispatch the same way. The publishing close of the
recorded order consumes the pending phrase, so a later helper needs a new
phrase ([decision](../evidence/WO-258/decisions.md#wo-258-d028)).

For a matching dispatched order whose helper is hidden behind a pipe, a
redirect or a prefix, the advisory names the same mismatch class and both
expected spellings ([decision](../evidence/WO-258/decisions.md#wo-258-d008)).

Run the printed `--publish` helper once, exactly as printed, with no redirect,
prefix, `cd` or pipe. `--dry-run` is optional when a prerequisite such as egress
or a foreign tag is in doubt. For a matching dispatched order whose helper suffix differs, the
advisory names the expected `--publish` and `--dry-run` spellings and the
mismatch class: extra words or whitespace, a shell operator or redirect, or
non-canonical material flag quoting or value. The admitted forms stay the
same. Its stdout is a summary; the full output is retained beside
`release-close.json` and the summary names that report. The retained-material
advisory and removal receipt carry counts by class and a digest rather than
path lists. `--list-material` prints paths, including preserved worktree
material; it is a diagnostic outside the admitted helper forms, so host
permissions decide whether it runs. Removal proofs retain their complete inventory in a digest-bound sidecar in the
same retained lane; missing or changed inventory blocks removal, and historical
inline proofs remain readable.

The close record's `steps` has one row each for prerequisites, runtime,
worktree-removal, publication, starter-refresh, prune and record. Each row has
`startedAt`, `finishedAt` and `durationMs`; a skipped step has null timestamps
and zero duration. Durations exclude nested steps; repeated visits accumulate
in one row. Prune includes session-end cleanup when the writer is released.
The worktree-removal row also carries `children`, rows on that step and not
steps: `base-fetch` (the target clone's base fetch and the finish's fetch of
main), `disposable-deletion` with the `files` and `bytes` it deleted,
`finder-metadata`, `journal-retention`, `git-worktree-remove`, `branch-delete`
and `preservation`, each with its `durationMs`, timed in the close and
reported by the finish and settle processes. Each is measured inside the
step's own time and outside any nested step, so their sum stays within the
row's `durationMs`, which still spans the step; the remainder is the
judgments and listings between them. A close that stops records `blocker: {
class, step, message }`, null when the attempt completes: the refusal that
stopped it, or else its first unresolved blocker, with the innermost step
that raised it. The class is assigned where the refusal is raised, never read
from its message, from a closed list: `undeclared-ignored-material`,
`not-clean`, `writer-held`, `preservation-refused`,
`declared-root-unreadable`, `host-denied`, `base-fetch` (also the bounded fetch
WO-246 adds), `foreign-tag`, `starter-refresh`, `publication` and `other`;
the summary prints it ([decision](../evidence/WO-252/decisions.md#wo-252-d006)).
A derived worktree the close keeps carries the class of the refusal that kept
it, as the order's own worktree does, and its preservation and journal move
are timed among the same children
([decision](../evidence/WO-252/decisions.md#wo-252-d021)).
`plan failures` reports the median total wall time and the slowest timed step
over the latest eight attempts carrying timings; older records keep their
ordinary counts without invented durations. Its `localReleaseCloses.blockers`
counts stopped attempts in the window `byClass` and `byOrder` and names as
`repeated` a class that stopped the closes of three or more distinct orders,
a successful close between them not resetting it; `plan start` prints each as
`close blocker repeated: <class> across N orders`, and an attempt recorded
before the field carries no class ([decision](../evidence/WO-252/decisions.md#wo-252-d007)).
A close is done when
the tag and Release exist, no worktree for the order appears in
`git worktree list`, its directory is gone and `git branch --list wo-NNN` is
empty, and no starter-refresh blocker remains. The lower-version no-release
outcome remains explicit. Diagnose and
finish cleanup blockers in the dispatched session; re-running the same command
re-checks an existing Release and never publishes twice. A retry after main moves validates the original annotated tag's commit,
manifest and order binding; later main commits do not retarget publication.
One close per order runs at a time. The latest receipt keeps eight inline
attempts and hash-named immutable archives; retries verify those archives
before using older publication or cleanup bindings. Failure to archive a parsed
attempt or read its referenced archives stops publication, retains the parsed
history and publication bindings, and keeps refused retries bounded. Restore the
named archive, or, after establishing it is unrecoverable, run the re-anchor
command printed by the refusal. Re-anchoring preserves surviving history and
records unavailable archive references without publishing or removing worktrees.
Retry a host denial of the exact
command once through the host permission flow before handing the operator the
printed command for `!`. A scratch repository, a nested repository outside
the intake lane that the tracked tree does not declare as a submodule, is
removed at close and recorded with its path, its head commit and whether a
remote held it; intake and declared submodules stay, an operator word through
`--material` preserves a scratch repository, and teardown is never forced.

The command proves origin reachability first, fast-forwards main, checks the
README release block, component bumps, notes profile and license pins, and
builds missing skeleton/kernel dist using installed dependencies. It consumes
the committed final-review event's passing `npm test` row. The reviewed source
and merged source must have equal code identity; the tag manifest records both
trees, the code identity, duration, time and evidence reference. It runs no suite,
`npm ci` or CLI smoke. Reports, control events, generated indexes, PR bodies and
release notes may follow the gate without changing its identity.

`--publish` first creates and pushes the validated annotated tag, then creates
its matching GitHub Release. The current human notes remain byte-exact from
review through tag and Release. Never move a tag, edit a published Release,
push core’s main or imply package/binary/hosted distribution. An equal target is an
idempotent retry only when the immutable tag names the same commit and manifest;
a differing Release body refuses without editing it. If Release creation fails
after tag push, rerun the same command. A lower target is an explicit no-release
outcome. A deliberately deferred eligible release needs a durable disposition.

**Starter refresh (WO-215).** After the tag and Release exist, the phrase
authorizes one further external effect: one verified commit pushed as a
fast-forward to `main` of each declared export sibling, bound to core’s origin
host and owner and the sibling’s name. Record its physical checkout once with
`worktree clone <sibling-id> <absolute-path>`; that path stays in the ignored
clone map. The helper checks the published head, checkout identity, branch,
cleanliness, remote binding and ancestry, then updates a disposable worktree
(or exports the kit for the first time). The export’s own emit, predicted
bundle comparison, harness check, kit verify and exact staged-file check run
before the hookless push. Before the branch push, an existing sibling tag must name the proposed
refresh commit or a proven prior refresh of the same core release. GitHub
availability and authentication precede the tag push.

After the branch push, core's release tag name is pushed as an annotated tag
onto the refresh commit through the same isolated lane and the sibling's
GitHub Release is created pointing at it, so a fork previews
`--from vX.Y.Z`. The tag's message and the Release's body name core's release
and commit and then carry its Read before upgrading, the reviewer's items and
the derived notices as core's own notes print them, because an instance's
owner may hold the starter alone. The kit guide's §Take a starter update
prints it from the tag. A retry finds both and reports current; it rewrites
neither, and admits a Release published with the one sentence that stood
before the section
([decision](../evidence/WO-351/decisions.md#wo-351-d003--a-starters-tag-and-release-carry-the-releases-upgrade-note)).
On an already-current sibling with a missing tag, the tag targets the
earliest ancestor whose committed manifest names that exact core commit and
release tag. The tag's name is core's.

A fork configures `remote.upstream.tagOpt=--no-tags`, fetches with
`--no-tags`, and previews a named starter release through a non-tag ref. Local instance release checks
exclude annotated tags whose message begins `Starter <tag>` and binds a
`Core commit:`; ordinary tags reachable from the current `HEAD` still count.
Both `check-surfaces --local` and `release prepare --local` use that ancestry
boundary: worktrees share tag refs, so an unintegrated sibling release must
not retime this worktree. Integrating its history makes its ordinary tags
eligible; publication still checks origin. A tag at another commit refuses unless it is
an ancestor whose committed kit manifest names this exact core commit and
release tag, preserving the first tag through a seed-only refresh; ancestry
alone does not establish that provenance (WO-221). Direct template seeds are refreshed only when each
changed copy exactly matches a prior exported template, including its regular
file mode. Historical starter manifests and ancestor core templates prove the
baseline, including seeds left behind by kit-only updates. A custom edit,
missing path or changed type for a changed template refuses by path before
any push; preserve the customization and restore its prior exported template
through a reviewed change before retrying. An unchanged template preserves a
customized working copy without blocking unrelated kit changes; a copy of
`CLAUDE.md` or `.gitignore` the refresh itself could not use, missing,
non-regular, without its hand-written floor or with a broken marker pair,
refuses by path before any write, naming the remedy. The refresh row
lists rewritten seeds; an already-current manifest can still need a seed-only
refresh. First export preserves an existing committed configuration and renders
the new README with its release name. An ignored or untracked local configuration
refuses before publication; commit its intended declaration before retrying.
Generated control/planning records and opted-in instance actions
remain unchanged. A kit check added or tightened in a release must admit the
records the previous release admitted, or the release is held until it does.
The core-only `instance-history` suite updates a committed fixture instance
and runs its own sync, index, planning and document checks against accumulated
record shapes. A new field refusal reported by an instance adds a shape at
the next planning pass. Release preparation writes the Read before upgrading
lines from the release's changed files: a changed renderer of a generated
page (the writer script, the module that renders the work-order index, the
meta table, the lineage index or the sibling index, or a module whose render
or format function one of them imports) names, in one line for every changed
renderer, the regeneration commands to run after the merge
before the next document gate reads the pages, and a changed host settings
emitter or a changed committed `.claude/settings.json` names a re-emit and a
new session, since the host reads the emitted settings when a session starts;
a release that changes neither adds no such line, and the derived block then
carries only its standing source-only line (WO-257). A release that changes
one of the three outputs an instance's own tool may build on (an event of
the control log, the `status --json` object or the usage report; kit guide
§Extending this instance) says so in its Read before upgrading, in a line
the order that changes it writes, since no changed file tells release
preparation that a shape moved
([decision](../evidence/WO-276/decisions.md#wo-276-d074--part-k-as-built-one-root-that-is-the-instances-by-guarantee-a-settings-fragment-that-only-adds-and-takes-no-pretooluse-hook-and-what-the-host-was-observed-to-do)). A Read before upgrading line never asks an instance
to edit a closed record by hand; a necessary migration needs its own planning
decision before release. Ordinary instance kit updates still preserve seed ownership;
the instance's own session previews the refreshed starter with the incoming
revision's launchpad, merges it on an update branch, re-emits and generates
the lineage index there, and commits the regenerated files in that update
pull request. Before its named stash the session deletes a generated untracked
lineage index on main, which the update branch regenerates, so the stash later
restores every record into the order worktree. After the operator merges it
with a merge commit, the session fast-forwards main and bootstraps without
leaving generated tracked-path files uncommitted. A fork of a starter exported
before the index was seeded generates and commits the index with its setup
commit before its first document gate; the lineage check names a missing index
and the command that writes it. It preserves the instance's records and
recovers an already
verified main activation into its order worktree. A missing release-block
remedy follows that update first and adds the block only if still absent.
The operator uses phrases and merges
pull requests; the session executes the update and recovery commands. Dirty,
missing, ahead, diverged or misbound checkouts and
failed checks refuse; later core commits are skipped and retries report
current without another push. Regular untracked `.DS_Store` files at any depth
do not make the recorded checkout dirty; preview and refresh preserve them.
Tracked changes and unrelated untracked files retain their ordinary checks.
Symlinks and directories named `.DS_Store` refuse even when ignored or empty.
Unreadable ignored directories are retained; other unreadable directories
name a relative path and the read-access remedy. Refresh and target-close
receipts record metadata-scan durations and skipped ignored directories.
An ignored ownership record retains disposable
worktree and branch cleanup across failures; retries finish that cleanup before
reporting current or skipped. Cleanup uses the recorded temporary parent and
filesystem identity, so changing TMPDIR alone does not strand it. If the clone map has changed, inspect the ignored
`<control-root>/local/starter-refresh/<sibling-id>.json`, restore its `checkout`
with `worktree clone <sibling-id> <absolute-path>`, retry close to finish cleanup,
then record the replacement checkout. Cleanup never adopts that replacement's
objects. If the physical checkout moved or disappeared, changing the mapping
alone cannot recover it: restore the checkout at its recorded path or perform
explicit manual ownership recovery. The checkout fast-forwards after success.
The five-field sibling receipt waits in main’s ignored pending lane; the next
`worktree start` carries it into the new order’s reviewed change and regenerates
its registry before consuming the pending file. Duplicate receipts for one
manifest collapse to one registry entry. A resumed start skips a missing
captured receipt only after finding the same hash in another worktree;
otherwise it refuses and names restoring the evidence. `release-close.json` and the
summary record each refresh without the local path. A refusal is a close
blocker with the same retry command and leaves publication unchanged. Target
orders, older-version closes and non-publishing closes refresh nothing;
dry runs judge the head main would fast-forward to and preview the checks
without changing checkout files or publishing, including the proposed sibling
tag and Release. Pending refresh or validated
cleanup work reports `preview`; an already current starter reports `current`,
and a cleanup ownership mismatch refuses with the same recovery guidance.

By default a registered target closes with `no-release`: fetch the declared base,
fast-forward the clone's base, prove the reviewed change is in it (by
ancestry, a squash or a rebase, or a commit named with `--merged-as`;
§Independent workflows and integration), remove
its local bundle, worktree and branch, then close the launchpad worktree.
A dirty base checkout, failed fetch or non-fast-forward base refuses before
changing clone refs; dry-run fetches for the containment preview without
moving the local base. The base counts as checked out only where a worktree
entry holds this clone's checkout of the base branch; any other entry for
the base, gone, reused or locked, is not one, and the close never moves the
branch underneath it: it completes when the base needs no move and otherwise
refuses naming the entry and the remedy; a checkout it cannot inspect
refuses. A close refusal that names a path names it relative to its tree, by
the tree's role, never as an absolute path; the rerun command it prints is
the one exception, carrying the launchpad's real path so it runs as pasted. An
ignored-material refusal lists each foreign path once, retaining nested path
names in the base checkout, and
prints the exact close command to rerun after moving or removing the listed
paths. Regular untracked `.DS_Store` files at any depth are disposable Finder
metadata, whether Git ignores them or not: they do not make the target or its
clone's base checkout dirty at close. Dry runs keep them; a publishing close
may remove them before its Git operations. Tracked changes and non-regular
entries keep the ordinary protections; ignored symlinks and empty directories
named `.DS_Store` also refuse. Base updates hold the clone writer reservation
lock and disable repository hooks and filesystem monitors. Both worktrees and the bundle remain
until cleanup is safe. If the bundle manifest is missing while its installation
receipt or shared-exclude registry member remains, close retains the source
even if the target directory is absent, and names restoring the installed
manifest and bundle files before the exact
retry command. It cannot report a clean close with that ownership residue.
A class or registration declares `disposable` paths (relative and contained;
the class's entries and the registration's compose into one sorted set and
nothing removes a class entry). An entry may carry two wildcard forms: `**`
as a whole segment matches any number of segments and `*` matches any
characters within one segment. Its last segment keeps a literal part with a
letter or digit, the floor that keeps a declaration from naming every ignored
file, so `*`, `**`, `**/*` and `libs/**` are refused at registration, as are
`*.*` and `.*`, whose `*` also matches a leading dot and so would name `.env`,
an operator note or `.runtime` itself, and `**/*.tsbuildinfo` is admitted
([decision](../evidence/WO-253/decisions.md)). A listed path lies under an entry when a leading run of its
segments matches the whole entry, and the shortest such run is the matched
root, so `**/node_modules` is one line for a whole Nx workspace's nested
caches. The close takes matches from the ignored listing it already holds and
inspects and prunes each matched root as it does a declared path; a link on
the way to a match refuses, naming the pattern that matched it
([decision](../evidence/WO-252/decisions.md#wo-252-d004)). At close, every
ignored path under a declared path is deleted from the target worktree before
the ignored-material judgment, and the base checkout's untracked files are
judged by the fetched base's `.gitignore` blobs, never the pre-merge working
copy's rules, global excludes or init templates. The ignore judgment supports
a streaming tracked-tree scan that retains only ignore blobs; a candidate
path list exceeding 16 MiB refuses with a named reduce-tree remedy and never
echoes the captured path list. Unreadable ignored base directories, unwritable declared output and symlink
components under disposable paths refuse before deletion, naming the tree,
path and access or preservation remedy. A filesystem removal failure after
deletion starts stops further deletion and names the checkout role, disposable
directory, failed entry, error class, access or immutable-flag remedy, and exact
close command to retry. The scan includes already-ignored files and files the fetched
tree stops ignoring: one the fetched tree ignores under a declared path is deleted,
one it ignores outside every declaration refuses naming the path and the
registration remedy, and one it does not ignore keeps the ordinary refusal.
The registration's optional `baseDisposablePolicy: "judge-only"` retains the
base checkout's output while keeping every material judgment and refusing
collisions with fetched tracked paths; the default `"delete"` also deletes
its declared output. Both policies delete the target worktree's declared output.
Preview, receipt and role text name the policy. Regenerable output selected
for deletion is deleted, never moved to scratch or offered back;
preservation is for operator material, evidence and intake. The kit's own
writes in the target are judged before either refusal and are never refused:
what a session recorded in the target's `docs/control/local/harness/`, the
journals, states and gate index a launchpad worktree's lane takes, and the
order's change reviews move into main's retained lane for the order beside
the launchpad worktree's; a writer directory the writer protocol proves
released, the `.runtime/.metadata_never_index` marker, the files of a
`.runtime/harness/<hash>` snapshot the kit installed, and the temporary-root
ledger's segments are deleted, the roots that ledger registers carried in
the record's `ownedTemporaryRoots` for the close's prune, which then judges
each by its marker once the target is gone. A lane or writer directory the
close reaches through a link, such as a tracked link to a directory
elsewhere, is not the target's: it is neither moved nor deleted and stays
where the link points
([decision](../evidence/WO-252/decisions.md#wo-252-d028)), and a refused
journal move is `preservation-refused` in the preview as in the move
([decision](../evidence/WO-252/decisions.md#wo-252-d029)). The ledger leaves
only with the target: it is deleted last, immediately before Git removes the
worktree, so
a removal that stops earlier leaves it untouched, and when Git's removal
stops while the target stands each segment is written back byte for byte
and its residue row reads `restored`, so every root it registers stays as
prunable as before the attempt
([decision](../evidence/WO-252/decisions.md#wo-252-d027)). A snapshot is
proven by its content, whichever runtime installed it, never by its
directory name: each file must match, by size and digest or as the same
package link, the name input whose digest is that name. That input is what
the runtime the target's hooks load, or main's, would install now; or the
record `.dotln-snapshot.json` that the installer writes into every snapshot
it creates, which proves the snapshot when its bytes hash to the directory's
name; or, for a snapshot installed before records, its own package files
when they reproduce the name with a pinned file list: a serving runtime's,
or the one its release pinned, which the kit keeps for every release from
v0.83.0, the first to name a snapshot by its pinned list and package
inventory, to v0.111.1, the last to write no record. The close writes the
record into a snapshot it proved without one before deleting any of its
files, and deletes every snapshot's record after its other files, so a
deletion that stops part way leaves the rest provable on retry. A file the
listing names at that path is judged like any other: undeclared, it is
refused; declared, it is deleted first so the record can take its place. A
file the listing does not name there, such as one the repository tracks,
serves only when it is the record byte for byte; otherwise the close stops
naming it before anything moves. A snapshot from a release before v0.83.0
is still refused: its name hashes only its pinned files, so no digest the
kit holds covers its other package files
([decision](../evidence/WO-252/decisions.md#wo-252-d026)). A held writer
stops the close before anything moves; any other file in those directories,
an operator note or a stray `.env`, is judged like any other path, as is a
snapshot file no proven input lists or one whose bytes differ, and a
refusal's named directory never covers declared output or the kit's
residue. Undeclared output is removed from the launchpad session by the
target's path, never by a session or writer in the target
([decision](../evidence/WO-252/decisions.md#wo-252-d005)). The receipt lists
the deleted roots with their file counts, a pattern's row also listing each
root it matched with its count, names in `residue` what moved and what was
deleted, and repeats the gate's
`baseCheckoutWrites` advisory, the untracked files a gate command left in the
clone's base checkout; an unreadable advisory record is reported as unavailable
and does not replace or block the checkout judgments. Under the registration's literal host-rule fallback the
close removes the order's rules. The launchpad gets no tag. The target gets
one only under `release: { "policy": "declared" }` with the order's
`**Target release classification:** patch | minor | major` header and
`release.close` in the registered authority profile: after containment is
proven, the next `v*` tag above the tags the merged base reaches (none means
`v0.1.0`; a tag an earlier attempt of the same close published is reused
with that attempt's recorded commit, even if the base later advances) is
created as an annotated tag on the merged base through the
isolated lane and the target's GitHub Release is created from the body the
order names (WO-227): `**Target release notes:** reviewed` renders the order's
five-section `RELEASE-NOTES.md` at the merged revision, the order title once
under the overview, links to the records the kit moved into the target
written absolute to the target at the tagged commit, other relative links
as their text and the close line last, and refuses before any tag push when
the file is absent or invalid; `objective`, or no header, keeps the title,
objective and close line byte for byte. The tag message and the body pass
the outward lint as a target's text: launchpad identifiers refuse outside
the kit's frame (the order title, the close line and the address, tagged
commit and record path the renderer itself writes for a moved record, whose
words are not reviewed either; a target URL, query or fragment the notes'
author writes is judged like the rest of the notes, whatever its commit or
bytes, though a fragment may name the closing order's own identifiers; a
match is exempt only when it lies wholly inside the frame, so a listed term
running from a written record path into the author's fragment is reviewed),
review words and context-mode private terms wait for `--confirm-terms
sha256:<digest of the body>` on the close, and the registered display name
reads as a name for the public review words (the private list is never
masked). The body's source, digest and confirmation are bound in the close
record: an attempt that pushed the tag and still owes the Release republishes
the bytes it bound or refuses on changed notes, and a completed Release,
legacy body or reviewed, stays current on a recheck by its recorded bytes.
Repeated rechecks retain the source, digest and confirmation of the actual
published body; later notes never replace that binding. A legacy Release
without a body binding acquires one from its admitted existing body.
The registration's optional `release.displayName` uses the launchpad name
shape and 64-character limit, defaults to the registration id, and makes the
Release title and tag message's first line `<displayName> <tag>`; the order title
and close line follow. Existing Releases keep their titles. `--dry-run` previews
the tag and title. Only a recorded real attempt owns an idempotent tag retry;
a different order's same-commit tag remains a baseline, and a tag at another
commit refuses by name. Declared target policy is recorded before cleanup
preflight; a refusal before any tag exists is a publication failure. All
publication prerequisites precede target deletion. A retry never adopts a moved
tag; if the remote tag disappeared, it can only
recreate the tag at the recorded commit
(WO-221).

A target order's records branch is versionless. Where its README carries a
release block, the one well-formed claim there stays at least as new as the
latest release; a kit root whose README carries no release markers carries no
claim, which the release-block rule reports as not carried and the kit guide
states in the same conditional form. It needs no
release notes; `release prepare --local` reports no release without assigning
a version or changing files. An instance self order keeps the version, notes, component and
workspace-pin checks; its manifest uses the carried tag template and compiled
schema declarations. Kit license surfaces check `docs/LEGAL.md` pins only when
the instance declares the file; missing pins in a declared file still fail.

Publication refuses tracked dirt; cleanup is best effort. Finish/settle preserve
intake and non-disposable control in main's ignored
`docs/control/local/retained/WO-NNN/`, retain collisions, verify bytes and
refuse unsafe symlinks or uncertain writer/gate ownership. Lane rows are
recomputed. After preservation verifies, each scratch repository is removed and
its row records the path, the head commit and whether a remote held it; a
repository the close could not remove is a blocker that retains the source.
`--material [<absolute-worktree>::]<path>=preserve` keeps a scratch repository
and `=disposable` states the default; a word that names the intake lane, a
declared submodule or no nested repository refuses. Attempts record
`release-close.json` there; failures writing the current attempt only advise.

After preservation verifies, removal restores write permission on directories
inside the subject that the current user owns, without following symbolic
links. A retained receipt binds the original subject path, its contents and
preserved destinations. A directory Git has already unregistered remains a
blocker until it is gone; the same helper removes it only after that receipt
verifies and writer/gate ownership is clear. Once the worktree and directory
are gone, the run deletes the merged branch. Dry runs show that deletion.

Leftover verification temporarily opens the anchored restricted beacon
directories and restores their original permissions when they survive. A
retry follows each path's latest cleanup outcome and resolves only blockers
bound to the path it removed; every retained row carries a reason and retry.
If close history is missing or unreadable, the order's retained removal receipts
can recover candidate paths, whose preservation proofs still decide removal.
When those receipts cannot distinguish the primary subject from a derivative,
the branch stays until every recovered candidate is gone. Paths already
recorded removed are excluded even if their old receipts survive.

`--dry-run` previews the prospective merged revision, manifest and cleanup
without moving main, registering/removing a worktree or publishing. It fetches
origin metadata and may build missing preview runtime in owned scratch, using
existing dependencies. It runs no suite or installation. Host egress and
approval remain host controls; the authorized session uses that permission flow.

`worktree publish` refuses unless the order's committed control record shows a
passing final review, naming the phase it read, as the target forms do
([WO-259-D010](../evidence/WO-259/decisions.md#wo-259-d010)); screens the lines
the branch adds, read as its commits hold them, with the local-terms list
before any push, refusing a refuse-mode match by file, line and mode, printing
each context-mode match by file and line and proceeding, and advising when no
list is registered
([WO-259-D009](../evidence/WO-259/decisions.md#wo-259-d009);
[WO-276-D010](../evidence/WO-276/decisions.md#wo-276-d010--where-each-screen-lists-a-context-mode-match-steps-a2-to-a4);
[WO-276-D024](../evidence/WO-276/decisions.md#wo-276-d024--each-of-criterion-a4s-eight-commands-has-a-case-in-both-modes-and-a-publish-screen-reads-the-bytes-it-pushes)); validates the
committed review row against the branch's code
identity and adds its machine-readable record to the PR body. Existing DCO,
publication, license and source-only controls remain. `npm run release -- notes
vX.Y.Z` and `npm run release -- list` inspect local annotated records without
network. Historical backfill remains separately authorized through
`release publish-notes`; old tag manifests retain their original contracts.

**Target publish (WO-064).** `worktree publish WO-NNN --target <request.json>`
publishes a target order's source-change episode in the target repository; no
launchpad branch moves and none of the self-publication records apply. The
host-owned request names the loadout, its compilation environment (never a
grant registry), the episode store, the pull-request base branch and an
optional verification store. The writer ran the loadout without its
`repo.push`/`pr.open` grants; publish recompiles both forms and requires the
episode's persisted identity, WorkOrder and envelope to equal the writer form,
the target branch to still name the observed commit, and the binary diff
digest to match the receipt. Each of `repo.push` and `pr.open` must be allowed
by the effective envelope and WorkOrder, pass the kernel guard, and be named
by an admitted grant whose `grantedBy` is `operator`. The branch, every pushed
commit message, the title (the host commit subject) and the generated body
(contract, acceptance matrix or its stated absence, host test outcomes, diff
summary) must pass the outward lint, and absent local terms refuse. A supplied
verification store must hold one acceptance matrix for the published head whose
criteria are exactly the WorkOrder's acceptance criteria; a matching revision
alone does not make another contract's verdicts this one's. Every
refusal precedes the first remote call. The host then pushes only the observed
commit without tags or upstream configuration, from a host-created bare
repository with hooks off, so neither the target's hooks nor its repository
configuration (an SSH command, an include, a receive-pack override, a
repository-scoped credential helper or URL rewrite, or an operator's pre-push
check such as a Git LFS upload) runs in the operator's publish process; the
push URL is origin's configured URL before any rewrite and must name the
repository the `gh` check resolved (WO-157; WO-064 D010). It opens the pull request through
the existing `gh` helper and appends `PullRequestOpened` to
`<store>/publication/`. A rerun for the same head reports the recorded pull
request and pushes nothing. Merging and releasing on the target stay with the
operator; [decisions](../evidence/WO-064/decisions.md) record the limits.
The generated body and disposition replies cite target-native commits, files,
criteria and declared references, omitting unmappable evidence with a count.
The outward lint rejects runtime evidence identifiers in branches, commit
messages, titles, bodies and replies; event payload references remain intact.

For a session order, `node scripts/worktree.mjs publish WO-NNN` reads
the committed contained `TARGET-PR.md` from the clean order launchpad.
It takes the branch from the draft record. Without one, the kind follows
the title's gitmoji (`:sparkles:` gives `feat`, `:bug:` gives `fix`,
an unmapped symbol gives `chore`) and the slug comes from the order
filename after its number. A conventional heading without a symbol keeps
its type. A plain heading uses `chore`. If the repository checks branch
names and excludes the inferred type, the helper takes the first allowed
type. Supply the branch explicitly when the team needs a different name.
A refusal over review terms ends with the full
command including its digest. Read the matches before running that line.

Draft and reviewed publications use the subject's merge base with the
fetched target base branch when that merge base descends from the activation
base. Otherwise they use the activation base. The Change table, existing-path
exemptions and no-change check use that described base. The closing sentence
also names the activation base when different, without rebinding any record.

At `verified` with a passing verification, an authorized draft uses
`draft-body.md` in the order's evidence. The explicit `--draft` form still
works. The helper reads the body's working bytes and uses a temporary
index to commit the target's working tree without changing HEAD or the
worktree's index. It records `DraftPrepared` before remote effects, pushes
from the isolated lane to the selected branch, opens a draft pull request
and records `PullRequestOpened` with `draft`, `branch` and `headSha`.

Retries reuse a prepared commit while its tree, parent
and title match. A failed PR edit may retry with a corrected title against any
recorded preparation or pull-request head for the same order, repository and
branch. An unexpected remote head refuses with commands to preserve that head
before a leased restore, or recreate an absent recorded branch; an attempt that
never created its branch may create it under an empty lease. Ignored and intake body paths, including symlinks into
those paths, refuse. A draft at `active`
or `ready-to-verify` refuses naming the phase, a second draft at the same tree
reports already published, and one at a new tree updates the same pull
request.

The closed-phase publish of the same order reuses that branch and
pull request: it pushes the reviewed commit with `--force-with-lease` against
the recorded draft head, updates the title and body, marks the pull request
ready and records the reuse; another `--branch` refuses. One pull request per
order; core names no draft step and no actor, the instance's order does
(WO-221).

The emitted hook admits only the node spelling of the controlled publish helper
in main at the phases the lifecycle makes it legal, under main's committed
registration, authority profile, operator grant and clone map, with host deny
rules still applying. The helper's tracked source files in main are compared
with one pinned main commit. A helper in the order worktree receives an advisory
with the command for main's copy. The comparison with both checkouts projects
the configured roots and the selected registration's `baseBranch`,
`authorityProfile` and `release`; gate commands and other operational fields
may differ. A differing publication field is named, while the grants file
still requires byte equality with main's committed file.

Claude's PreToolUse hook checks the bare helper
before returning a changed Bash input. A target publish and a release
close retain their admissions. A launchpad order must be the dispatched
order with a passing final review. A pass or update must be on its own
branch. A typed correction prevents substitution.

For a single admitted helper the hook can drop output redirects, a
redundant `cd` and output sent to or followed by `echo`, `cat`, `head`,
`tail` or `cut`. Its `allow` returns the original input with only the
command changed, keeps flags and describes what it dropped. Other work
stays in place with advice to run the plain helper. Host deny and ask
rules still apply. Other PreToolUse hooks see the original. Auto mode can
still decline. With `autoMode.classifyAllShell` the outcome is unknown.
Codex has no tool-call hook. On a decline, report the host's words and the
command and continue independent work.

Raw Git, gh and npm receive no automatic
registered-target admission; `worktree start` prints launchpad-based sessions
for Codex (`codex --add-dir <target>`), Copilot (`copilot --allow-tool …`)
and Claude Code (`claude`, then `resume: next`). Claude's executor-only
`target-worktree` grant resolves the active order's unique local registry row
at each judged write while its phase is `active` or `repairing`, admitting
only the registered target under the row's physical launchpad binding.
Copilot reuses the same hook; host deny and ask rules still apply. The
`Next (run manually)` block starts Codex from the launchpad and adds the
target, consistently with these host lines; a session started inside the
target uses the separate worker bundle.

A registration's `hostRules: "literal"` writes that
order's exact rules to the main checkout's untracked local settings and
`.codex/rules/dotln-WO-NNN.rules` until the close removes them, `harness check`
naming a stale one.

The hook journals each admission it carries as a
`registeredTargetAdmission` row (the order, the registration and the
command's kind) and each withholding as an `advisory` row in the session's
host observation log, `docs/control/local/harness/<session digest>.jsonl`
under the launchpad root (the digest is the SHA-256 of the session id),
which a session reads as a file; a host denial after the hook's allow is
journaled as a `HostPermissionDenied` row, and a prompt the operator
answers leaves no row (the 2026-10-19 fork-requests pass §6).

A session that ran the npm spelling reads, at v0.85.0, the ordinary PreToolUse row with
`effect: "lifecycle.run"` and `allowed: true` and no
`registeredTargetAdmission` row, which is what the operator's instance
observed for its WO-005 draft on 2026-10-20; since v0.87.0 it reads an
`advisory` row naming the node spelling (the 2026-10-20 fork-answers pass §4).

Claude ownership is held in an ignored per-order sidecar
under the configured control root's `local/host-rules/`, preserving rules the
operator already held; JSON settings contain no comment markers and Codex's
TOML configuration contains no prefix-rule table. A `host-rules --rewrite`
requires the committed literal opt-in and matching target registration before
changing any rules; `--remove` remains available after opt-out for recovery.

Settings and sidecars are checked before start or close mutations. The Codex
file hash and path are owned by that sidecar and its exact ignore line is
removed at teardown. Rewrite removes retired owned prefixes; removal journals
the before/after allow lists by hash before replacing settings atomically, so
a retry removes one owned occurrence and preserves duplicates. Intervening
allow-list edits refuse for inspection, and an incomplete removal must finish
before a rewrite. A removed and identically re-added
sole operator rule is unobservable and remains an ownership limitation.

The latest passing final review must bind `targetSubject` and `targetGate`.
When records are filed in the target, `TargetRecordsCommitted` must bind
the target's clean HEAD as a records-only child of the reviewed commit.
When records stay in the instance, the reviewed commit itself must be
the target's clean HEAD.

The publisher validates installed bundle ownership before reading its
file list; a missing or drifted manifest cannot erase that ownership. It
rechecks each recorded blob, path and mode, refuses bundle files and a reviewed base with no change, screens every pushed commit and the
final body, and requires both effects in the registered profile and an
operator grant for that repository. Session publication reads both from
main's committed configuration and registry, requiring the working files to
match those blobs. The publishing branch cannot authorize itself.

The publisher uses the same isolated push lane and
forge identity check as the episode route. The body appends the change and
target check results, never command text or runtime identifiers. The main
checkout's ignored control-local `target-publications/WO-NNN` log records
`PullRequestOpened`. An explicit target retry reports that same commit's
publication without pushing. Run the finished command again to publish
the launchpad's records branch. It carries the control segment and record
links, refuses re-added moved reports, and proves equal code identities at
HEAD and its merge base with `origin/main` in place of a reviewer product gate.
A changed code identity still requires that reviewed gate.

Each registered repository declares `gate.commands` (named argv and positive
`timeoutMs`), `plain` and covering `review` selections, and an optional
`documentationRoot` (default `docs`, with the launchpad's default segments).
`node scripts/target-gate.mjs WO-NNN [--review]` runs in the target worktree
and binds each command and selection row to its non-ignored bytes and HEAD;
a command's mutation judgment compares its own before and after state. A later
innocent command can pass, but any failure, timeout or mutation still fails the
selection, even if another command restores the initial bytes. A missing
repository registration produces a named briefing diagnostic. Target-order product-gate
claims resolve only to these rows, with the latest covering row for the current
command definitions deciding;
the launchpad document gate still judges its documents. Passing final review
records `targetGate` at the clean reviewed commit. The reviewer then commits
the instance records (the order's records and evidence) on the order branch.
Where the registration keeps records in the instance
(`repositories.<id>.records` is `instance`) that is all: the target publish
takes the reviewed commit as its head, refusing when the target's HEAD
differs from it, the order publish needs no `TargetRecordsCommitted` and
prints that the records are in this instance, a declared target's Release
notes link no record into the target, and the index card says where the
records are ([decision](../evidence/WO-276/decisions.md#wo-276-d090--part-n-as-built-a-registration-says-whether-its-orders-records-are-filed-into-the-target-or-stay-in-the-instance-mains-value-governs-every-reader-and-a-committed-records-binding-decides-an-order-in-flight)). Where it files them into the target
(`target`, the value when the key is absent), `npm run resume --
target-records` copies the order and moves decisions and every filed report
into that root as one records-only commit, each filed record ending with one
provenance line naming the launchpad by its release display name, the
launchpad commit at filing (the commit kept in the pending operation, so a
retried filing writes the same bytes) and the record's path there: its
relative links resolve at that commit on the launchpad, whose order branch
history the launchpad records publish pushes (WO-257; the display name is
screened as its own surface, and the path and commit are the kit's frame).
The first filing refuses, naming the records commit, while a source, or a file
a source links at the literal path a reader at that commit follows, differs
from the launchpad's HEAD
([WO-259-D012](../evidence/WO-259/decisions.md#wo-259-d012),
[WO-259-D016](../evidence/WO-259/decisions.md#wo-259-d016)). The filing
then removes the moved sources, which the reviewer commits, and records
the filed paths and hashes in
`TargetRecordsCommitted`. Metadata, follow-up indexes and status resolve moved
records through the recorded repository, commit, root, path and hash, reading
regular blobs without replacement refs; current registration paths and working
copies cannot replace that evidence. Run `npm run meta` and `npm run plan --
followups --sync` after moving records. An ignored pending receipt lets the same command
resume an interrupted commit or source removal after verifying the exact bytes.
Records-only and planning commits use the host's signing policy, as starter
refresh does; hooks and filesystem monitors stay disabled. A signing failure
retains the pending work for retry.
Changed inputs refuse with the work retained. Raw evidence and the body stay in the instance.

`npm run plan -- target-publish <repository-id> --base <commit> --from
<directory> --branch docs/<slug> --title <title> --body-file <path>` publishes
only product and planning documents under the same root, refusing hidden files,
Finder metadata, editor backups and unsupported file extensions from the planner's
read commit. The title becomes the commit subject, so both naming checks
apply when selected. The conventional checks use the `docs` type for
planning, for example `docs/course-notes` and `docs: Add course notes`.
The destination can [choose its own conventions](../KIT.md#choose-which-naming-checks-to-use).

Its operator-grant registry must match committed authority bytes; unrelated
planning drafts may remain. The target cleanliness check disables configured
filesystem monitors as the other host Git reads do.
It prints links for the instance's planning document and leaves
refutation scoped to the instance subject. A failed publication preserves its
temporary worktree and pending receipt; rerunning the same command validates
and resumes that commit, then completes cleanup after publication.

## Documentation freshness and ownership

The executor owns current factual documentation for its change. Before
declaring implementation ready, update affected blueprint facts and their
reader entry points in the same pass: examples, names and paths,
component/source claims, capability limitations, runbook instructions, planning
recommendations, and publication links where the change reaches them. Use the
diff and inbound references to bound the check.

Write back by editing the sentence that is now wrong and citing the evidence; a
dated paragraph appended under a product heading is a receipt and belongs in
the order's evidence README, and a candidate belongs in the planning map;
`scripts/docs-check.mjs` in `npm run test:docs` refuses both shapes in a
product document.

The same rule holds for every standing document, not only a product document:
the sequence, the map's catalog, a workstream, a repository profile and an
instance's operator record state what is so for their readers and are replaced
in place, and the dated account of what happened lives in a record, which is
the order's decisions, the pass's document, a verification or a receipt
(§Operator-opened planning pass, item 7, which also names the kinds, the reader
entry points, the read census and the red tags).

The final reviewer judges a changed standing document's diff: a replacement
passes, a dated account added under a standing heading returns to repair,
and so does a changed passage its reader cannot follow, which the review
names. The rule the write-back is held to is the one every role carries: a
passage is judged by what its reader can understand, and accumulated prose
is rewritten or split. A long paragraph is a smell and no fault, and the
document check lists the ones a branch writes (§Operator-opened planning
pass, item 7)
([WO-281](../evidence/WO-281/decisions.md#wo-281-d011--step-5-the-final-reviewer-returns-a-changed-standing-passage-its-reader-cannot-follow-in-the-rule-every-role-carries-and-in-product-07)).

No operator message is saved verbatim in a committed artifact (operator
direction, 2026-11-07, ignored capture SHA-256
`123eb18018301f41fb4b107f0fb0ad53eb40eb38b13c75a906f588dc913c6cd6`): a
committed document, record or source file paraphrases the operator and cites
the ignored intake capture by its digest; a quotation is written only where the
operator asks in the session for that message to be saved, recorded as an
`operatorQuote` naming the capture's digest and the request's, or where a clone
or fork has turned the rule off in its configuration.

Every role and every worker carries the rule, and `npm run test:docs` enforces
it on what a branch adds against its merge base with `main`, so a record
written before keeps its bytes.

The verbatim screen compares each line a branch adds, or joins by deleting what
stood between, to Markdown under a document root or at the repository root, or
to source under `scripts/` and `packages/*/src/`, with every text capture under
this checkout's ignored intake root, and a run of twelve consecutive words both
hold fails naming the file, the line and the capture's digest, never the words;
a run the repository already held at the merge base is its own text, which a
capture may quote, and a checkout with no capture prints `verbatim screen: no
captures` and passes.

A changed file the screen cannot read, and an intake root it cannot list, fail
naming the path; a directory or a capture below the intake root that its owner
closed is private material, which never fails the check, so it is named in an
advisory and the status line reads `no readable captures` when nothing could be
read ([WO-259-D020](../evidence/WO-259/decisions.md#wo-259-d020)).

A current record's operator-attributed words without a capture citation fail
where the branch adds or changes them, stay an advisory elsewhere, and the
historical baseline keeps its note.

The exception is typed: `operatorQuote` carries `captureSha256` and
`requestedIn`, the digest of the capture holding the operator's request to save
that message, which a record the branch adds must name and the screen exempts
for that capture alone
([WO-259-D006](../evidence/WO-259/decisions.md#wo-259-d006)).

Both checks are one stop, `verbatim-operator-words`, with a level as any
record stop has: core refuses, and an exported instance advises until its
owner sets it, naming a file once however many runs it holds. The election
`features.verbatim-operator-words`, which was the rule's switch, still sets
the level where a root makes it and writes no line for the stop: elected
both checks advise, declined both refuse
([decision](../evidence/WO-287/decisions.md#wo-287-d021--part-c-the-paraphrase-rules-stop-has-a-level-an-instance-is-told-once-a-file-and-the-election-that-was-its-switch-still-sets-it)).

A document that moves keeps its bytes, and
[`docs/control/document-moves.json`](../control/document-moves.json) names
where it went. Every reader of a reference gives it one meaning: the link
check, the entry points, the reader bindings, the red tags, the read census and
`plan documents` read a moved document's own links from the directory it was
written in, and an old path the map lists names the document where it lives
now. A moved path is never reused: the document check refuses a file at one, so
an old path names one document whenever it was read or linked.

The accounts of how this guide's own rules arrived are in the [execution-guide
record](../planning/passes/execution-guide-record.md). Record the affected
surfaces and evidence in the existing work-order outcome or breakout receipt;
do not create a new ceremony or rewrite unrelated historical artifacts.

The front page, `README.md`, is edited only by an order whose leading header
carries `**Front page:** README.md` on main, or whose current order bytes and
recorded operator decision carry that declaration through a validated execution
amendment. Amendment authority admits page prose only; it cannot change the
control record.

Both routes retain the “What runs today” line budget that
`docs/control/front-page.json` records on main: the section is named once among
the headings, the page holds no raw HTML outside its marker lines and no
receipt outside its generated blocks, and each counted line is one whole,
unwrapped sentence of Markdown prose; a new bypass or wrongly refused sentence
becomes a row of `scripts/fixtures/front-page-corpus.json` before the check
changes, and the front-page order applies the operator's recorded judgment,
asking only about a choice no record covers.

The release block between its markers holds only the version line `release
prepare` writes. Any other order proposes a capability the page should mention
as one sentence in its evidence README, and when a planning pass finds two such
proposals waiting, it files a front-page order
([WO-189-D001](../evidence/WO-189/decisions.md#wo-189-d001), [closed
judgment](../evidence/WO-189/decisions.md#wo-189-d021--repair-close-the-surfaces-where-github-and-the-parser-disagree-and-judge-each-line-twice)).

Apply the [corpus maintenance constraint](03-architecture.md#corpus-policy)
when choosing that surface: reuse an existing outcome or receipt, link canonical
evidence, and regenerate derived views. Retaining required evidence does not
require repeating its explanation in another report. A proposed consolidation
must preserve the current source, verification, and recovery contracts.

The verifier checks those claims and runnable examples against the subject and
acceptance evidence. Final review checks their consistency across the resulting
documentation and publication package. It may make only the already permitted
non-substantive corrections; material mismatches return through repair and new
verification. A dedicated publication order may improve an edition or repair
broader editorial debt, but ordinary fact updates do not wait for that order.
See [publication ownership](08-publication-compiler.md#freshness-and-ownership).

Refresh generated evidence at the dispatch/result points already named above.
The work-order README's proposed sequence comes from the marked block in the
human planning map; completion marks come from the control fold. Change the
recommendation at its source and regenerate rather than editing checkboxes.
The local source worktree can describe staged work while main still describes
the last merged source. Label that distinction instead of making either view
claim evidence or releases it does not have.

## Verification review and attack

Verification is the implementation review and attack before final acceptance
[[WO-187](../work-orders/WO-187-verification-attacks-and-reviews.md)]. Run these
three duties in order on the first verification. After a repair, use the
re-verification scope below. Choose relevant lenses and state why in the report.

1. **Attack the change.** Judge every original criterion and reproduce its
   consequential claims. Vary what executor fixtures held constant: empty,
   forged or stale inputs and records; working directory; a member outside
   the declared list or vocabulary where the criterion promises to refuse it; a second or repeated token; the real
   corpus instead of a fixture; and paths introduced by a repair. Name tried
   variations and explain those that do not apply. Consuming the executor's
   passing handoff rows (the structural row, the Preflight rows and the
   document row, or a complete row) limits product-gate reruns, never
   independent probes or `--only` reproductions. Check earlier findings as well.
2. **Review the implementation.** Read the whole subject diff, asking whether
   it is correct beyond the named criteria, whether a simpler alternative
   holds the same contract, what a maintainer will not understand in six
   months, and whether it fits repository principles and the platform lens
   in §Goal-aligned decisions. Propose improvements with concrete evidence.
3. **Read the worker reports and reproduce.** Read the current execution or
   repair's criteria-adversary, design-improver and consistency reports and
   every later round's (below), in `docs/control/local/reviews/WO-NNN/`,
   together with the executor's dispositions. Reproduce the
   claims your verdict rests on. Spawn a fresh `dotln-worker` only to reproduce one named
   claim you cannot run yourself, with only the order and diff. Never
   delegate the verdict [2026-10-07 pass; the operator's direction of
   2026-10-02 as WO-187 D051 records it](../evidence/WO-187/decisions.md#wo-187-d051--ship-the-sub-agent-duties-as-filed-and-board-a-separate-improver-sub-agent-for-planning).

The operator delegates decisions to each phase, including at blockers: make
and explain the choice in the ADR or decision record, with evidence, tradeoffs
and a reopening condition. No-op and deferred are valid outcomes when their
evidence, consequences and reopening conditions are recorded. Do not ask the
operator to arbitrate implementation
or change criteria. Continue under the existing requirements and authority;
a permitted operator-only packet records the safe default and consequence
without demanding a response. This is a standing direction for every phase
[[WO-219-D003](../evidence/WO-219/decisions.md#wo-219-d003--own-decisions-in-every-phase),
2026-10-23].

A finding fixed during a passing final review remains listed once with its
original class and the `follow-up` route; the report prose records its fix and
passing evidence. This retains the complete finding count without adding a
fourth route or presenting an already fixed defect as an unmet criterion.
A final review's `findings` hold what that review found. A follow-up the
verification listed, which the final review repairs, stays in the
verification's record and is not listed again, since the class counts measure
what verification missed; the report's prose and the order's decision record
its repair.

Every finding takes a route: `blocking` when an acceptance criterion is
unmet, or when the change breaks behavior `main` had and a probe on
supported input shows it (fail the verdict); `follow-up` for every other defect, reproduced
and boarded, a defect in the declared surfaces that breaks no criterion
among them; or `operator` for a decision packet that names the choice only
the operator can make, evidence, alternatives and consequence. The verdict
is bound to the criteria: WO-112's VER-002 to VER-006 each met every
criterion and failed on new in-surface defects, and the order closed by
override after seven verifications [2026-10-07 pass](../planning/passes/machinery-reset-2026-10-07.md). Maintainability alone
is a follow-up. The verifier routes a blocking finding with its repair rule
on its own authority; `operator` is for a choice outside the order's
criteria and declared surfaces, never a request to authorize a repair
inside them [WO-187 D042, 2026-10-06; 2026-10-11 pass](../evidence/WO-187/decisions.md#wo-187-d042--ver-004-verifier-process-failures). §Discipline's Adjacent Repair boundary still applies: the
next repair, if one happens, fixes boarded follow-ups in the declared
surfaces within the Boy Scout bound. The verifier writes evidence and its
immutable report, never the implementation it judges.

A blocking finding names the criterion it fails and the supported input
that reproduces it, or the behavior `main` had and the probe that shows
the change broke it.
[How work runs §3](14-how-work-runs.md#3-what-ends-an-order) says what
supported input is and which input that a judge writes by hand returns an
order, and a judge reads it before routing a finding. A finding on an input
that the section does not let return the order, a hardening wish or a design
preference is a follow-up: WO-247's verifier announced that an injected status string would
block criterion 1 before any supported input reproduced it, corrected the
classification before filing and boarded the hardening (D014), and the
operator's direction of 2026-11-01 is that more findings take that funnel
and fewer block. A finding against the clean-room floor or an authority or
credential boundary blocks whatever criterion it misses, as the floor's own
refusals do. A criterion no candidate can meet because of how it was
written is not a failure of the product: the verifier records it with
`npm run resume -- defect` in one of the five classes of §Operator-opened
planning pass and judges it `defective` in its record, with that class, the
record's ordinal and its evidence; the final reviewer confirms it in the same
form with its own evidence, or, finding it judgeable, fails with a blocking
finding whose ground names it; and the operator retracts a wrong record
(§Operator recovery
controls). No role records a waiver from words that did not ask for one
[[the 2026-11-01 pass](../planning/passes/fork-blocks-close-residue-reviews-criteria-desktop-opt-in-2026-11-01.md);
[WO-249](../work-orders/WO-249-criteria-judge-the-product.md)].

A verification and a final review each end with a `PhaseResult` record, one
JSON object beside the report it belongs to: `VER-NNN.json` beside
`VER-NNN.md`, and `FINAL-NNN.json` beside `FINAL-NNN.md`
[[WO-301](../work-orders/WO-301-a-handoff-and-a-judgment-are-records-the-command-validates-phaseresult-v1.md)].
The dispatch briefing prints the record's path and its fields. The
completion command validates the record and saves its path and digest in
the event. It also requires the Markdown report and saves its digest. The
report explains the judgment to people. The command takes the judgment
from the record, which must contain exactly the following fields.

- `schemaVersion` follows the opening event. Verification and final reviews
  opened before the update use `phase-result-v1`. New final reviews use
  `phase-result-v2`. The briefing prints the version to file.
- `kind`, `workOrderId`, `id`,
  `verdict` and `report` are the dispatch's own: `verification` or
  `final-review`, the order, the allocated id and report path, and the
  verdict the command states.
- `subject` is `{"tree", "codeIdentity"}`: the candidate tree and its code
  identity, both computed without the order's own evidence, verification and
  final-review directories, so writing the record or the report changes
  neither. `npm run resume -- briefing` prints both on its `Subject:` line;
  read them after the last write outside those directories. A record written
  for another tree is refused.
- `actor` is the completion flags' normalized actor, the object a refusal
  prints (§Operator resume phrases gives the flags and what `ultra` becomes),
  and `cost` is the phase's process cost (§Discipline).
- `criteria` judges each declared criterion once:
  `{"id": "<id>", "judgment": "met|unmet|waived|defective", "evidence": ["<line>"], "receipts": []}`.
  A waived or a defective entry adds the `ordinal` of its record, and a
  defective one its `class` (§Operator recovery controls). A criterion judged
  twice, left out or not declared is refused.
- `findings` lists every finding once (below). Each `unread` item is a
  line of text in version 1. In version 2 it is an object with two fields,
  `what` for the unchecked item and `risk` for what could be wrong.
- A passing version 2 final review also requires `publication`. Follow
  [the forms](15-what-each-document-says.md#pull-request) and run
  `npm run release -- render WO-NNN` before the document gate. A failing
  judgment omits `publication`.

If the record is missing or the command cannot parse its JSON, the refusal
gives the path and the full field list. If a field fails validation, the
refusal identifies the problem. Run `npm run resume -- briefing` to see the
full list again. Correct the record before retrying. Once the command
accepts it, preserve the record and report unchanged.

A fail names what it failed on. A finding is
`{"id": "F1", "route": "blocking|follow-up|operator", "class": "escape|integration|new-scope", "summary": "<one line>"}`,
and a judgment with none writes `[]`. A pass holds no blocking finding, and a
fail holds a criterion judged `unmet` or a blocking finding ("a fail names an
unmet criterion or a blocking finding"). A blocking finding also carries its
`ground`, one of `{"criterion": "<id>"}`, `{"suite": "<name>"}`,
`{"retained": "<the earlier finding>"}`,
`{"openFailure": "<what was wrongly accepted>"}`,
`{"regression": "<the behavior main had>"}` or
`{"boundary": "clean-room|authority|credential"}`, and its `reproduction`,
the path of a file under the order's evidence directory. A blocking finding
with no such ground or no such file, and one whose ground names a criterion
the order does not declare or the same record judges met, meets the stop
`finding-ground`: core refuses the result, and an exported instance prints
one advisory that names the finding and records
(`npm run features -- list` prints the stop and the level each root sets).

At the second failed judgment of one activation, the fix briefing names
both reports. Run `npm run worker -- review --kind criteria --host <host>
--order WO-NNN --recut`, then run the same command with
`--recheck <planner-report>` in place of `--recut`. Each worker starts fresh.
The planner reads the filed order and the two reports. It names the repair
for each returned criterion or blocking finding, or supplies an exact
numbered replacement with every scenario row and the evidence it retires.
For a legacy completion the planner lists the items the report returned.
The refuter judges that list and checks the supported inputs, observable,
command and objective. A smaller promise needs its exact passage in the
filed order.

Copy each admitted replacement into the order verbatim and bind it with
`npm run plan -- amend-order WO-NNN --recut <refuter-report>`.
The amendment records both rounds. Status shows the retired evidence and
the row to withdraw with `amend-order WO-NNN --withdraw <row-ordinal>
<reason>`. The next handoff needs an admitted repair, a bound replacement
or the owner's subsequent waiver for every returned item. A later pair can
settle an item that an earlier refuter returned. Withdrawing a bound pair requires fresh rounds before its replacement can bind again. The `judgment-bound`
level governs that handoff as well as the failed-judgment ceiling.

Each failed verification or final review adds one to the activation's count.
A pass preserves the count. The failed completion records the count, the
absolute ceiling, the current level of `judgment-bound`, and what the judge
returned. The returned items identify the report, its plainly unmet criteria
and its blocking findings with their bases. Earlier completions count too.
Their returned items are unknown.

If a judgment command was interrupted after recording its result, retry
the same dispatch with the same actor and verdict. The command compares
the JSON record's digest with the event's `resultHash`. A match returns
the recorded result without appending an event. Even a change to JSON
whitespace causes a refusal naming the accepted digest. The report's
digest plays no part in that comparison.
[Retry and refusal checks](../evidence/WO-301/decisions.md#wo-301-d034--explain-judgment-retries-and-record-refusals "Core evidence")

At the default ceiling of three, core records `held` in the third failed
completion. Status names the judgment and the command that releases its hold.
An instance defaults to `advise`. An attended session sees the advisory and
may repair. A drive stops while repair is pending and offers an attended
`resume: fix`, a higher ceiling or setting `judgment-bound` to `off`.
At `off`, failed judgments still count and the drive can repair. An existing
hold lasts until its owner raises the ceiling through
[Operator recovery controls](#operator-recovery-controls). [WO-293-D004](../evidence/WO-293/decisions.md#wo-293-d004--one-completion-owns-the-count-the-returned-items-and-any-hold "Core evidence")

For a design defect in the declared surfaces, the verifier names the repair
rule itself; it is blocking only when a criterion is unmet or a regression
is reproduced. Reviewers and verifiers judge confinement and security
boundaries from the recorded rule and propose defensive repairs, without
working out circumvention paths. After one provider safeguard refusal, change
approach; the standing stop after two consecutive refusals remains. Before
emitting an audit or repository read, select verdict-relevant fields, budget
the aggregate batch and check for nested gate logs or truncation. Keep full
results in scratch. An acknowledgement of a process failure names its durable
record and disposition in the same response.

On re-verification, re-derive every criterion whose surfaces the repair diff
touches and reproduce the repaired findings. Carry untouched claims with
their original evidence; an earlier passing fixture is not evidence for a
changed path. Where the repair's reach is unknown, read wider and name what was not read. Judge a new defect against the five grounds in [How work runs §3](14-how-work-runs.md#3-what-ends-an-order).

The verify briefing prints every `Known issues and carry-ins` section of the
order as written, under a header naming its label's line, the last line
printed and the line that ended it, then the latest filed planning judgment
naming that order's known issues. The reader is
`scripts/lib/verification-briefing.mjs`: a section starts at the field's
label or a heading of that name and ends at the next heading or at an
order-field label after a blank line; fenced lines are text; the briefing
advises on an empty section or an unclosed fence. The latest planning receipt
remains authoritative when its findings field is malformed: advise that its
findings are unavailable, never resurrect an older receipt. A missing receipt
id uses the filename; a valid empty findings list prints `known issues: none`.
The work-order text and latest receipt are the briefing sources; map citations
are read separately when the order names them.

| Lens | Question | Suitable changes |
| --- | --- | --- |
| Correctness and tests | What input or transition disproves the claim, and does its test fail? | All orders; especially state, parsers and repair |
| Design and coupling | Is there a simpler implementation with the same contract and fewer coupled parts? | APIs, machinery and architecture |
| Platform fit | Is the capability a consumable, externalizable interface used here and understandable outside this session? | New capabilities and artifacts |
| Operator flow | Can a person finish the task and recover without another routing ritual? | CLI, lifecycle, UI and handoffs |
| Authority and private data | Do effects stay authorized and public data stay separate from private inputs? | Hosts, writes, transport and publication |
| Maintainer in six months | Can the next maintainer explain the rule and change it safely? | Every nontrivial implementation |

Every execution runs its independent reviews as a ladder with an end,
before its complete validation run and only after implementation and its
write-backs are complete, never as early scouts. An order's header sizes
round one with the line `**Review ladder:**`. `full`, which an order without
the line also runs, is three fresh independent `dotln-worker` reviewers over
the whole diff against the merge base, each given the current order and diff
with a distinct brief. `combined` is one worker carrying the three briefs.
`paired` is those three reviewers and one combined worker on the same tree,
all launched before any fix and none given another's report. The planner
writes the line, the index shows it on the order's card, and the index check
refuses any other value on an open order; a settled order keeps what it
closed with ([WO-276-D039](../evidence/WO-276/decisions.md#wo-276-d039--part-c-as-built-the-blocking-rule-in-every-brief-one-review-for-a-fix-the-ladder-line-and-the-paired-record)).
The criteria adversary seeks concrete
counterexamples, failed acceptance criteria and missing regression tests;
design cleanup is outside its brief.

The design improver looks for simpler structure, lower coupling, sound
error handling and what a maintainer will struggle to understand in six
months. For a tool or lint, identify valid work it could obstruct and
check how the owner can adapt or decline it. Criterion verdicts and
adversarial test design are outside this brief.

The consistency reviewer's sole brief is to verify
that write-backs and related metadata are complete and agree with the change:
product and operational documentation, decisions, indexes, cross-references,
package and lockfile versions, release metadata, generated artifacts and
installed guidance. This explicitly includes test dependencies, fixture
inputs and manifests, fixture version pins, generated test baselines and
evidence-source declarations.
Give that reviewer the corresponding source and generated surfaces to check.
Trace each changed document, emitted output and helper to every consuming test
by path, symbol, old/new text and byte/count pins; follow transitive imports
and fixture copy/export manifests. Check oracle selectors, command/field
inventories, runtime setup, gate environment and timing assumptions. Use
relevant retained gate failures to search for the same failure shapes.
Preserve intentional contract pins; update expectations from requirements,
replacing incidental prose coupling with semantic assertions. A suite's case
titles are no pin to trace: they are checked for duplicates within a file
and against no registry, so a case added, renamed or moved between files
changes no list ([WO-276-D053](../evidence/WO-276/decisions.md#wo-276-d053--part-e-as-built-case-titles-checked-for-duplicates-no-per-case-time-bound-a-fixed-self-host-edition-the-statement-wordings-as-a-table-and-one-vertical-task-a-file)). Report each producer and consumer in `tracedConsumers` with its changed
contract, consumer, command and observation. Include `generated-pages` and
`fixture-manifests` and describe unsearched boundaries in `report`. The
recorder checks those assignments against the prepared request.
It does not duplicate criterion attacks or design review.
An issue discovered in another reviewer's brief is transferred,
not reviewed twice. The executor judges every distinct finding before it
fixes one, and records that judgment in the round's decision: which writer
the kit has (a tool, a role, an author's ordinary text) produces the input
the finding names, or that none does; whether the failure is open (a copy,
a broken link or a wrong pass admitted) or closed (a valid input refused
with a plain remedy); and what the fix costs. It fixes an open failure and
a closed failure on an input a writer produces, and it records a closed
failure on an input no writer produces, with no code. A reviewer's
`blocking` label is the reviewer's claim, never that judgment, and a
round-one finding blocks on the verifier's standard above: the criterion it
fails with a supported input, a leak, or behavior `main` had. The brief of
every round states that standard, and a round-one brief asks each finding to
say which writer produces the input it names or that it found none. A review
worker's label sorts findings for the executor before a handoff and returns
no order: the judgment above decides what is fixed, and a judge returns an
order only on the grounds of
[How work runs §3](14-how-work-runs.md#3-what-ends-an-order). A parsed
structure is preferred to a new scanner of source text. WO-259's executor
wrote and then reverted a second JSON reader for a key spelling no writer
produces because its reviewer had marked the finding blocking, and thirteen
of that order's twenty findings were of that kind
([WO-259-D021](../evidence/WO-259/decisions.md#wo-259-d021),
[WO-259-D022](../evidence/WO-259/decisions.md#wo-259-d022), reviewed by
[the 2026-11-08 pass](../planning/passes/git-2-31-support-and-fork-returns-2026-11-08.md));
the briefs and the executor's role text carry the rule
([WO-276-D039](../evidence/WO-276/decisions.md#wo-276-d039--part-c-as-built-the-blocking-rule-in-every-brief-one-review-for-a-fix-the-ladder-line-and-the-paired-record)).
After a paired round one the executor first records each distinct finding in
the round's decision, as an entry of a `roundFindings` array: an identifier;
the finders among `criteria`, `design`, `consistency` and `combined`; a
class, which is `criterion` (it fails an acceptance criterion on a supported
input, or breaks behavior `main` had), `lesser` (a real defect a gate or a
final review would meet), `improvement` or `none` (no writer produces the
input, or the finding is wrong); and a disposition, `fixed` or `recorded`.
It then fixes the union under the judgment above. The document check reads
the array's shape and nothing else, and `npm run plan -- failures` counts,
over the orders that declare `paired`, the findings of each class that only
the combined worker found, that only the three kinds found and that both
found, beside each order's first verification.
Round two is the recheck: each reviewer whose findings were fixed confirms
those fixes, then reviews the whole current change against its base again,
and a new finding is admitted only when it breaks an acceptance criterion or
a behavior `main` had, the verifier's own standard; any other new finding is
recorded in the handoff, not fixed. A recheck that read only each repair
found nothing while the complete run then failed on what the whole change
held (the operator's item 17 of 2026-11-03), so the recheck reads the whole
change and the admission rule, not a narrower reading, keeps it from opening
new fronts ([WO-255-D003](../evidence/WO-255/decisions.md#wo-255-d003--a-recheck-reviews-the-whole-change-again)). Round three, the last, runs only when round two's fixes
changed code again: one combined worker carrying the three briefs reads the
delta since round two's reviewed tree under the same rule. After it no
reviewer runs in that execution or repair; the executor judges the remaining
delta. A round whose preceding fixes touch only comments, documentation,
formatting, test names or regenerated files is skipped, and the handoff line
says so. A repair made inside an execution after a failed complete run takes
no review round: the run that failed judges its own repair, the handoff's
review line counts the repair's changed lines as unreviewed, and the verifier
reads the whole candidate. A fix dispatch answers its report and runs no
ladder: it repairs the failing case and the class the failed report names,
redesigns only where recorded evidence shows the larger change is the better
solution, and has the repair read once, by one combined worker carrying the
three briefs over the change since the tree that report judged. The first
execution's ladder read the whole change, the verifier named the failure
with a reproducer, and the verifier reads the whole candidate again
([WO-276-D039](../evidence/WO-276/decisions.md#wo-276-d039--part-c-as-built-the-blocking-rule-in-every-brief-one-review-for-a-fix-the-ladder-line-and-the-paired-record)). For an order whose execution plan is divided into
parts the ladder is read for each part: a part's ladder runs when that part's
steps and write-backs are complete, a part after the first opens it with
`--since` naming the commit of the checkpoint the part before it ended on, the
limit of three rounds holds within a part, the parts' rounds are the
execution's ladder, and a complete run that a part's own step names is that
step's evidence and not one of the selected runs
([WO-276-D021](../evidence/WO-276/decisions.md#wo-276-d021--the-role-text-of-steps-a6-a7-a9-a11-a12-and-a15-and-the-installed-roots-bytes)). The ladder
finishes before the closeout's selected runs and no reviewer runs after
they pass; the
executor's own pass and an earlier run's reviewers cannot stand in for a
round. The admission rule is what ends the ladder: WO-237 ran four recheck
rounds (19, 13, 4 and 12 distinct findings) and a fifth from one reviewer
before the operator stopped it, because each recheck opened new fronts; the
rounds found defects, and the loop, not the review, was the defect
[[the 2026-11-01 pass](../planning/passes/fork-blocks-close-residue-reviews-criteria-desktop-opt-in-2026-11-01.md),
the operator's items 6 and 6.a of that day;
[WO-250](../work-orders/WO-250-reviews-converge-and-every-worker-counts.md)].

How a round's reviewers are launched through the helper, where each report
lands, what a round's report must hold and how an agent's returned text is
recorded are in
[§Review helper and round reports](#review-helper-and-round-reports).

The executor's handoff record (§Discipline) carries the ladder's counts in
`selfReview`:
`{"found": N, "fixed": N, "recorded": N, "rounds": R, "unreviewedLines": M, "reason": "<text>"}`.
All six fields are present and the five counts are whole numbers. `reason`
says why any lines went unreviewed, such as a skipped round or a repair the
failed run judged; it is one line of text whenever `unreviewedLines` is
above zero and may be empty otherwise. Each round's reports stay where the
helper wrote them, and the round's decision judges its findings. Reviews
belong to the execution or repair run; ordinary edits do not expire them or
require new reviewers. The executor owns the final handoff and write-backs
before the document check. Both completion commands refuse a record whose
`selfReview` is absent or out of that shape. The counts do not prove a
review occurred; the mandatory review is the executor's duty. No additional
receipt or hash check is required.

Final review is acceptance: the criteria, the integration and the release
surfaces. A finding outside the criteria that breaks no behavior `main` had
is a follow-up by rule, never blocking; the class counts below still measure
escapes [2026-10-07 pass](../planning/passes/machinery-reset-2026-10-07.md). Its record lists every finding once in
`findings`, in the form a verification's record uses (above): an id `F1`,
`F2` and so on that no other entry has, a route (`blocking`, `follow-up` or
`operator`), a class and a one-line summary, and `[]` for a review with no
finding. The class is `escape` when the defect was present in the verified
subject and inside verification's instructed review scope; `integration` when
it arose from integrating main or preparing the release; or `new-scope`
otherwise. Record the basis for that judgment in the report's prose.
`final-review-result` counts the record's entries and never a prose line. It
records the three class counts; an entry with a bad or repeated id, or
without a listed route, a listed class or a one-line summary, is refused by
name, so every recorded review's counts are complete and its `unclassed`
count is zero. `plan failures` shows per-order counts (its export includes every
order); `plan start` gives escapes per final review across all attempts of
the ten most recently reviewed orders. Historical events without counts are
unmeasured, so the rate is unknown until every review in that window is
measured.

Byte headroom is an operating-cost goal: measure before and after, preserve
useful duties, and board any overrun for optimization with equivalent
usefulness [[operator direction, 2026-10-05](../evidence/WO-187/decisions.md#wo-187-d003--preserve-useful-guidance-and-report-byte-overruns)].

## Review helper and round reports

The mechanics of a review round: the helper that launches a round's
reviewers, the lane its reports land in, what a report must hold to be the
round's record, and the recorder for a worker an agent launched itself.
The ladder they serve, with its rounds, its admission rule and its blocking
standard, is in
[§Verification review and attack](#verification-review-and-attack); the
executor's root states the ladder, and the verifier's and the reviewer's
roots read that section and not this one
([WO-276-D055](../evidence/WO-276/decisions.md#wo-276-d055--part-f-as-built-the-shared-rules-as-records-the-rule-by-role-table-the-refutations-steps-from-its-command-the-review-helpers-section-and-the-meters-second-number)).

A recheck resumes the same worker where the host keeps it (Claude's
`SendMessage`), because that worker holds the diff and its own findings and
the recheck asks whether each fix holds and whether the whole change still
holds under its brief; where the host cannot, a fresh worker reads the prior
report. Reuse saves the re-read
and keeps the findings' wording consistent; the anchoring it brings is
accepted for that question. Either way the re-task counts one use against
`subagentCap`, as every launch does: in a Claude session the hook counts each
`Agent` launch, each re-task (a `SendMessage` or an `Agent` call resuming a
known agent) and each kit launch by its literal command, and under Codex,
whose tool calls are unhooked, the helper counts its own launch and the role
text keeps the explicit count. `node scripts/harness.mjs usage <session>`
prints `workers: launched N (claude A, codex B), re-tasked M, cap C,
remaining R`. A full ladder spends seven uses (three round-one workers, three
rechecks and one combined worker) against a default cap of 20; a skipped round
spends fewer, so three clean round-one reviews end the ladder at three uses,
and a worker that returns no report costs its use and a retry; `subagentCap`
in `docs/control/budgets.json` is the operator's knob.

`npm run worker -- review --kind criteria|design|consistency|combined --host
codex|claude [--model <worker or model>] [--effort <level>] [--order WO-NNN
[--target <repository-id>] [--part <letter>|<letter>-<letter>] | --subject
planning [--capture <file>]...] [--since <tree>] [--round N] [--recut | --recheck
<report>]... [--dry-run]` launches one
review worker
with the canonical brief: the generated `dotln-worker` definition with its
probe rule, its rule that what a worker returns paraphrases the operator, and
its rules that a worker never reads or prints the contents of
`docs/control/local/` (journals, ledgers, the terms list, the reviews lane
beyond the report it was given) and never prints a commit header or an author
line, which every role's text and the Claude worker definition carry, and
which a Codex launch is given as the preamble `npm run worker -- show`
prints ([WO-259-D003](../evidence/WO-259/decisions.md#wo-259-d003)), the reviewer
brief this section and the role text state (all three
for `combined`), the round's admission rule, the order's text (or, with
`--subject planning` on a `planning/` branch, the branch's changed planning
documents and orders), the diff stat between the base and the working tree
written as a Git tree, and for a recheck the earlier findings to confirm or
refute, named by kind and round, with the tree their round reviewed. The base
is the merge base with `main` for round one and a recheck, and the tree an
earlier round reviewed for the combined round; `--since` names another. For an
order whose execution plan is divided into parts, `--part <letter>` names the
part under review: the brief then tells the worker to judge the change against
the order's design frame and that part's own design, steps, criteria,
Preflight line, known issues and non-goals, and that a criterion of another
part the change does not meet is no finding
([WO-276-D023](../evidence/WO-276/decisions.md#wo-276-d023--a-review-launch-names-the-part-whose-criteria-are-due)). With
`--target <repository-id> --order WO-NNN` the subject is a registered target's
order: its activation names the repository and the base commit, the
launchpad registers that repository and its target registry names the order's
worktree on `wo-NNN` (the binding release close and target publication use),
the diff is that base against the target worktree's tree, written and read
with the host's safe Git options so the target's own hooks and file monitor
never run, the worker reads the target worktree and writes nothing there, the
launch counts as any other does, and the report is the launchpad's
([WO-255-D008](../evidence/WO-255/decisions.md#wo-255-d008--a-registered-targets-order-is-a-review-subject)).
A review is never refused or narrowed for its subject's size (operator
direction, 2026-11-05,
[the 2026-11-06 pass](../planning/passes/fork-returns-and-review-batches-2026-11-06.md)):
a brief past a worker's context is split into batches over more workers,
every document the pass changed is reviewed, and no pass withdraws an
amendment to fit a reviewer. A round's documents are those changed since its
base, the branch's merge base or the tree `--since` names (a named tree since
which no document changed falls back to the merge base, so a fresh ladder
over the branch's own tree reviews the whole branch); each is inlined
under the per-document cap (200,000 bytes), and a larger one stays a pointer
to the checkout. A brief past the ceiling (400,000 characters, the one
constant `CHANGE_REVIEW_BRIEF_CEILING` in `scripts/lib/review-worker.mjs`)
is split into batches of whole documents, one worker per batch, each brief
under the ceiling and carrying the round's whole document index with its
batch numbers. Each batch answers its assigned capture IDs and every assigned
prior finding. The aggregate qualifies finding IDs by batch (`b2.F1`),
reserving room for a later kind and round prefix. It includes all typed item
dispositions and traces. One `not-held` answer keeps that aggregate recheck
`not-held`. The round remains incomplete until all batches have accepted
results. A retry can finish the missing batch or reconstruct the Markdown
view from a previously accepted result.
It is the route to a Codex worker from a Claude session, a Claude print worker
from Codex, a planning subject and a target's order; in a Claude session the
`Agent` tool with `dotln-worker` stays the ordinary route. It launches through
the transports the entropy review uses, at the option `--model` names, else
the one the session's dispatch line named for that host, else the host's
default (§Model-specific notes): Codex under a read-only sandbox with its tool
features on, and Claude print with `Read`, `Grep`, `Glob` and a pre-approved
list of read commands, every other call denied and the project's own
instructions and hooks off. `--dry-run` prints the argv, the option and the
brief and writes no report. The brief gives the worker a budget
(about 30 minutes and 120 tool calls) to watch and stay within, returning the
findings it has and naming what it did not reach as it nears either, because a
worker stopped at a hard limit (60 minutes) returns nothing; the transcript is
never a limit, since Codex's event stream echoes every command it ran, so the
final message has its own file and only the stream's tail is kept for its usage
counters.

A round needs what its brief states: a recheck names its report with
`--recheck`, and the combined round, round three unless `--round` or its
report says otherwise, names an earlier report or its base with `--since`. It
writes `docs/control/local/reviews/WO-NNN/round-<N>-<kind>.md` (a repair's
under `repair-<n>/`, and never over an existing report), or for a planning
subject the same names under `planning-<branch>/`: the branch's name after
`planning/`, with any character other than a letter, digit, dot, underscore or
hyphen escaped as a URL escapes it (`planning/2030-01-02/recheck` is
`planning-2030-01-02%2Frecheck/`). A second pass on one day, or a pass that
crosses midnight, keeps its own rounds, and since every lane decodes back to
one branch, two branches never share a lane; a name too long for one directory
is refused before any worker starts. A round one other than the combined round
that names its base with `--since` starts a ladder of its own under
`since-<tree>/` inside the lane, and its rechecks follow it there; when it
reviews the very tree its lane last reviewed, the helper and the record name it
a re-roll in an advisory
([WO-255-D002](../evidence/WO-255/decisions.md#wo-255-d002--the-planning-lane-is-the-branch-and-a---since-round-1-starts-a-ladder-of-its-own),
[WO-255-D026](../evidence/WO-255/decisions.md#wo-255-d026--a-planning-lane-is-the-branchs-name-escaped-so-it-decodes-back-to-one-branch)).
A `.json` beside each report carries the closed findings shape (`id`,
`severity` `blocking|should-fix|note`, `summary`, `file`, `line` and a `basis`
of `{criterion}` or `{regression}`, the vocabulary a verifier's blocking entry
carries, or null), the base and the reports the round answered with their
records' digests.
The planning criteria review accepts `--capture <file>`. Preparation gives
each selected capture item its own ID, including items with the same display
number in separate captures. Each worker answers the IDs it received with a
disposition, location or reason, and separate note. A `missing` or `deferred`
disposition remains visible for the planner to address.

Run `npm run worker -- review --kind criteria --host codex` to launch a
review. The helper binds the repository, reviewed tree, base, selections,
brief, batch, assignment and channel before the worker opens its pinned
checkout. It reads Claude's successful `structured_output` or Codex's assigned
final file, records attributable usage, and journals the launch. The source
checkout can move while the worker reads the pinned tree
([request binding](../evidence/WO-300/decisions.md#wo-300-d003--bind-the-input-and-the-return-channel-before-a-worker-reads "Core evidence"),
[result schemas](../evidence/WO-300/decisions.md#wo-300-d004--give-ordinary-planner-and-refuter-requests-their-own-closed-schema "Core evidence")).

To use an in-session worker, run
`npm run worker -- review --kind criteria --round 1 --prepare`. Give the
worker its printed prompt and input directory and save its whole JSON result
in the printed return slot. Run
`npm run worker -- record --request "$request_id" --from "$return_slot"` with
those printed values. Supply observed model, effort, host, duration or token
counts when available. Preparation consumes zero launches. `--dry-run`
previews the prompts and allocation sizes.

The v2 result includes the request ID, version, findings, rechecks, files
read, narrative, items and traces. A request prepared for a re-cut also
binds the activation, filed order, assigned keys and source completions and
reports. The refuter answers the identified planner round and digest. A
recheck names the filed report with `--recheck`. The reader checks the
accepted binding and digest and continues to read historically filed v1.
An identical retry recovers its first result and a different submission
reports a conflict. For an interrupted view, use
`npm run worker -- record --request "$request_id" --recover` with the ID in
the diagnostic. It reads the accepted batches and consumes zero launches.
The `record-input` stop determines how the root reports an
incomplete request. Suppressing its message leaves the request incomplete.
A return the recorder refuses is not kept: a launched worker's output is
discarded and a session's slot is cleared, so a session keeps its worker's
reply until the record is accepted and submits a corrected result to the
same request. A session record files the host, model and effort the session
attests, and `unknown` for one it does not
([refused returns and unattested values](../evidence/WO-300/decisions.md#wo-300-d013--judge-the-verifications-follow-ups-and-state-two-as-built-rules-where-a-session-reads-them "Core evidence")).
A round takes one request, bound to the tree it pinned. Until its report is
filed, the options that prepared or launched it resume that request on that
tree, and other options are refused; for a newer tree or other options a
fresh round 1 names its base with `--since`, and a recheck or a combined
round takes the next `--round`
([a round's second request](../evidence/WO-300/decisions.md#wo-300-d014--run-one-live-in-session-review-on-the-integrated-tree-and-board-what-it-met "Core evidence")).
Release close moves the lane into the order's retained lane under `reviews/`,
beside its journals. The reports are the executor's working record; the
consolidated account and the handoff line are the committed one.

## Discipline

Before adding or tightening a tool or lint, try a team whose workflow
differs. Identify the work the tool saves and a valid task it could
interrupt. Try the team's way through, whether that means changing a
setting, keeping its own tool or working without the check. A preference
that forces a fork or costs the team unrelated protections fails this test.
[Design decision](../evidence/WO-354/decisions.md#wo-354-d035--judge-a-tool-by-the-work-it-helps-or-blocks "Core evidence")

An artifact's shape comes from its contract and the check that judges it; an
older instance records what happened and supplies no template. For an order or pass
document without a form, use the nearest one on [page 15](15-what-each-document-says.md)
and record the gap in a decision for the next planning pass.
Preserve required content. Useful information helps the intended reader
understand the subject, answer questions, decide or act, verify claims, or
recover reasoning. Retain the context, evidence, examples and alternatives
that serve those needs. Judge that against the reader's actual task; no
universal score is defined.

Byte counts measure resource cost. They do not establish quality, select a
best example or justify removing useful context, and structural passes do not
prove usefulness. Writing guidance names the contract, kind and reader without
ranking historical artifacts by size. [Decision](../evidence/WO-235/decisions.md#wo-235-d039).

Each format the code reads has at most one reader, and every other source
calls it. Markdown is read through the shared readers of
`scripts/lib/markdown-links.mjs`, over the pinned Prettier parser the scripts
carry under `scripts/lib/vendor/` so the lifecycle reads it before any
install. A work order's title and header are read through
`scripts/lib/work-order-document.mjs`, which parses a document once however
many fields are read from it and gives a header as the whole document reads
it: for a header alone it parses the order's lead, through the paragraph of
the first line that could end the header, where the parser itself finds the
header's end in that text, and the whole document wherever it does not or
the text below could change the lead's reading
([WO-276-D131](../evidence/WO-276/decisions.md#wo-276-d131--the-repair-of-ver-002-ten-findings-in-code-each-closed-as-the-class-it-names)). The carried parser's extensions read inline and display
math between dollar signs, a Liquid tag and a wiki link as one span with no
children, across line breaks as well, and none of them is CommonMark: a
link, a code span, a comment or a label written between two dollar figures
would be hidden inside one. The parse entry hands the parser a copy of the
text in which the characters such a span needs stand as private-use
characters the text does not hold, one for one, so no span forms and every
offset holds, and the tree's strings take the original characters back: a
dollar sign and a brace before a brace or a percent sign wherever they
stand, since they mean nothing to CommonMark, and a wiki link's inner
brackets only where the extension would read one, so the outer brackets
keep their meaning and a link whose text opens with a bracketed word is
read as written. Every reader then takes CommonMark's reading of such text. A check of where the parser's own
reading and another renderer's differ asks for that reading, the spans
included: the front page's guard refuses each such span, since GitHub reads
it another way. A label that opens a line inside a GFM
strikethrough between two tildes, which holds its lines as its own children,
opens its field as it would outside it
([WO-276-D169](../evidence/WO-276/decisions.md#wo-276-d169--a-label-that-opens-a-line-inside-a-span-the-parsers-extensions-read-as-one-node-opens-its-field),
[WO-276-D178](../evidence/WO-276/decisions.md#wo-276-d178--the-ladders-first-round-eleven-findings-from-three-reviewers-five-of-them-in-a-criterions-class-each-closed-as-its-class-with-a-case),
[WO-276-D181](../evidence/WO-276/decisions.md#wo-276-d181--the-front-pages-guard-reads-the-parsers-own-reading-with-the-spans-the-parse-entrys-neutral-copy-had-taken-from-it-the-checks-before-the-second-round-found-it),
[WO-276-D183](../evidence/WO-276/decisions.md#wo-276-d183--the-ladders-second-round-two-regressions-the-first-rounds-repairs-left-or-made-each-closed-as-its-class-and-five-lesser-findings)).
An order's acceptance criteria are the numbered list the parser reads under
their label, to the next label or heading, and text that holds none of its
items, a note or a comment, is read past. The reader keeps the numbers the
author wrote, so a list that skips one (1, 3, 4) reads as written. It is
held to the line reader the lifecycle used before the shared parser, for
which every line up to the next label or heading at the margin that opened
a numbered item was an item. Where another block holds such a line,
whatever its number, the parser has read a shorter list than the author
wrote: a wrapped line that opens with an HTML tag's name or a comment, such
as a placeholder `<option>`, starts a raw block that holds the items after
it; a wrapped line that opens with three backticks or tildes starts a fence
that holds them as code; a paragraph between items takes them as its own
text; and a wrapped line that opens with a number sign, or a bold label
indented short of an item's text, reads as the next heading or label, so
every block after it, to the next label or heading at the margin, is read
as the list's. A label or a heading set at the margin between groups of
criteria ends the list as well, and every block after it, up to the first
ordered list, is read for the next number after the last item: only that
number, since prose after the criteria may wrap onto a line that opens with
any other, and a later section's own list, which starts at one, ends that
reading
([WO-276-D192](../evidence/WO-276/decisions.md#wo-276-d192--the-repair-of-ver-006-a-criteria-list-is-refused-where-a-block-holds-an-item-numbered-as-none-before-it-was-not-only-where-it-holds-the-next-number),
[WO-276-D194](../evidence/WO-276/decisions.md#wo-276-d194--the-repairs-combined-review-a-wrapped-fence-prose-after-a-complete-list-and-a-repeated-number-each-closed-by-holding-the-refusal-to-the-line-readers-items)).
Every reader of the list refuses
such an order,
naming the line and the remedy (a code span, a backslash before the
bracket, a re-wrap, the item's own indentation, or a group named in its
items' text), and never reads a shorter list; a resident's mission check
records it as `contract-unreadable`
([WO-276-D175](../evidence/WO-276/decisions.md#wo-276-d175--a-criteria-list-the-parser-reads-as-shorter-than-written-is-refused-by-every-reader-of-it-and-never-returned-shorter),
[WO-276-D178](../evidence/WO-276/decisions.md#wo-276-d178--the-ladders-first-round-eleven-findings-from-three-reviewers-five-of-them-in-a-criterions-class-each-closed-as-its-class-with-a-case),
[WO-276-D183](../evidence/WO-276/decisions.md#wo-276-d183--the-ladders-second-round-two-regressions-the-first-rounds-repairs-left-or-made-each-closed-as-its-class-and-five-lesser-findings),
[WO-276-D185](../evidence/WO-276/decisions.md#wo-276-d185--the-ladders-third-round-the-criteria-class-closed-by-reading-every-block-after-the-closing-one-to-the-first-ordered-list-a-reading-wo-276-d183-rejected-on-a-reason-that-did-not-hold)). JavaScript and TypeScript source is read through
`packages/skeleton/src/source-reading.mjs`, a build-free module that reads
tokens in the calling process and starts the compiler's interface once for a
batch, only where a caller needs a syntax tree. A reader of comments in
sources that may hold a regular expression, a template or JSX is such a
caller, since after a closing parenthesis or brace only the grammar tells a
regular expression from a division: the comment check and the feedback
audit take their comments from the tree
([WO-276 D127](../evidence/WO-276/decisions.md#wo-276-d127--the-comment-check-reads-its-comments-from-one-syntax-tree-batch-so-every-admitted-extension-is-judged-and-a-regular-expression-is-never-a-comment)).
Shell is read through
`packages/skeleton/src/shell-reading.mjs`, the hooks' reader, also build-free.
JSON is read through `JSON.parse`. A page a command generates is an output,
never an input: its reader takes what the generator derives, in process or
from the command's own structured output, and a committed record holds only
what a generator observed outside the repository's files. A runtime package
imports no Prettier and takes the structure its caller parsed; the resident
takes its mission documents and its work-order cards from
`scripts/resident.mjs`.

The document gate holds the rule. It refuses a non-test source under
`scripts/` or `packages/*/src/`, in any dialect the source reader parses,
that reads a fence, a heading, a table row, a list item, a bold field label,
a marker comment or JSON text with its own pattern, naming the file and line
and the reader to call ([WO-276-D131](../evidence/WO-276/decisions.md#wo-276-d131--the-repair-of-ver-002-ten-findings-in-code-each-closed-as-the-class-it-names)). Its exceptions are named in
`scripts/lib/markdown-screen.mjs`, each with its file, its pattern and its
reason: the patterns that only resemble Markdown, and the two readers of chat
text that run inside a hook, where no parser can be reached. A new name there
is a change a reviewer reads. The carried parser is left out of this screen
and of the words screens only where its bytes are the recorded ones
([one reader a format](../evidence/WO-276/decisions.md#wo-276-d031--part-b-begins-on-part-as-checkpoint-and-is-ported-from-the-earlier-worktree-whose-choices-are-restated-here);
[the source reader, the cards and the single parse](../evidence/WO-276/decisions.md#wo-276-d033--what-this-part-changes-in-the-ported-readers-one-build-free-source-reader-no-committed-cards-one-parse-a-document);
[the shell reader](../evidence/WO-276/decisions.md#wo-276-d034--the-shell-reader-moves-as-the-hooks-read-it-and-the-refusing-classifier-keeps-its-own-tokenizer);
[the carried parser](../evidence/WO-276/decisions.md#wo-276-d032--the-carried-parser-is-proven-by-recorded-hash-and-left-out-of-the-screens-by-its-bytes)).

Standing documents hold current state for their readers; dated accounts belong
in decisions or the pass document. Integrate each change into the affected
paragraph or section, link the decision record and read the result as a whole.
A one-line edit is sufficient when the passage remains coherent. Rewrite or
split a passage when accumulated additions obscure its meaning, preserving
its useful information. Keep an established useful structure; broader
reorganization needs a concrete defect or a changed reader need. No sentence
count or size target governs this judgment.

Work on a document repairs relevant passages and nearby defects within the
authorized scope; it does not trigger a sweep of all old documents. Substantial
cleanup outside that scope needs a deliberate quality pass. [WO-235-D042](../evidence/WO-235/decisions.md#wo-235-d042)
records this maintenance boundary.

Use `quality pass: <target>` to request that pass in the current session. The
assistant resolves the target from the request and repository, states the edit
scope, and proceeds. It asks only when the target or intended reader is
materially ambiguous; an omitted target does not mean every document.

| Target | Example |
| --- | --- |
| One file | `quality pass: docs/PLAYBOOK.md` |
| A file list | `quality pass: README.md and docs/PLAYBOOK.md` |
| A folder | `quality pass: docs/product/` |
| A described set | `quality pass: the documents explaining worktree recovery` |
| A passage | `quality pass: the opening paragraph of docs/PLAYBOOK.md` |

Read the contract, surrounding context and factual sources, then improve
usefulness, currency, coherence and organization within that boundary. Preserve
useful information and established structure; leave sound passages unchanged.
A passage target permits wider reading, not a whole-document rewrite. Correct
generated documents through their sources and preserve immutable records. Check
factual changes and links, run the existing checks appropriate to the changed
documents, read the result, and report changes, no-change outcomes and unresolved
facts before continuing the original task.

This command authorizes the described documentation edits. It changes no
lifecycle phase, adds no event, gate or quality score, and retains writer
isolation, live-gate protection, host permissions and publication controls.
The guidance is in every generated role. When the prompt's own first content
line opens with the command, under the ordinary prefix rule, Claude's hook also
adds it to assistant `additionalContext`, never to the operator's terminal
notice; an active operator control such as `analysis:` takes precedence and
supplies only its own context. Only that line counts, so a prose mention, a
task notification or another agent's report (which opens with its envelope)
does not invoke it; the hook consults no earlier prompt or transcript record.
[WO-235-D043](../evidence/WO-235/decisions.md#wo-235-d043) records its scope and
[WO-235-D063](../evidence/WO-235/decisions.md#wo-235-d063) its delivery rule.

Expected-data changes name their cause and provenance in decisions; consistency
review traces changed contracts through their consumers with file-level source
and generated evidence, including fixtures, manifests and installed guidance.

- **The standing file.** An executor that stops with its order unfinished
  finishes the step in hand and writes `docs/evidence/WO-NNN/standing.md`
  before it ends the turn: the steps of the execution plan done, the step in
  hand and its state, what comes next, and what is undecided. It replaces
  the file at each stop. When the operator tells it to stop, pause or wait,
  it calls no tool and so writes no file: its answer says where the work
  stands, and it writes the file if the operator asks
  ([the stop and the standing file](../evidence/WO-342/decisions.md#wo-342-d041 "Core evidence")).
  The briefing of an active order names the file
  while it exists, as a repair's does, and the phase's completion
  (`implementation-ready`, or `repair-complete` in a repair) removes it and
  says so, so the file is never committed and the handoff file is never
  edited for it. A day's figure (`spend.daily` in the budgets) asks for no
  stop: at or above it the prompt's facts say that the figure is reached,
  which informs the operator, ends no turn and refuses nothing
  ([the figure and the standing](../evidence/WO-276/decisions.md#wo-276-d098--part-p-begins-on-checkpoint-45-the-bound-reads-worked-time-from-the-phases-journals-the-days-figure-is-advisory-and-the-standing-is-a-file-of-its-own-with-the-parts-consumer-map-and-its-two-gates),
  [a reached figure ends no turn](../evidence/WO-297/decisions.md#wo-297-d002--a-reached-daily-figure-ends-no-turn)).
- **The handoff sequence (2026-10-07 pass, revised 2026-10-19).** Finish
  source edits, run `npm run format`, use `npm run sync` for stale
  publication, bookkeeping and installed-harness artifacts (a gate compiles a
  stale runtime itself). The executor and every repair start one complete
  run, `npm test -- --review`, in the background and never under the bounded
  probe wrapper; it leads with failed and newly changed suites, while older
  branch changes may follow exclusive work. After it passes
  they write the report with its evidence, run `npm run test:docs` once
  after the last document edit, and record. Verification consumes the
  executor's complete row at the current identity and uses focused probes.
  Final review integrates main, reproduces each blocking claim first and
  fails without a complete run when one reproduces; otherwise it reuses the
  passing complete review row at the integrated code identity when one
  exists, and only when none exists runs `npm test -- --review` once in the
  background after the last source edit and formatting, awaiting it with
  `node scripts/harness.mjs evidence --wait` while reading the subject. No
  role writes gate inputs or starts agents during a run, and a review gate
  admits no record writes. Completion consumes the rows and runs no gate. A
  source edit changes code identity, so the complete row must run at the new
  identity, as must the final review; report, control and
  generated-document edits keep code identity. An edit to documents alone
  keeps it too, the kit guide and every other authored document included: it
  owes `npm run test:docs` on the exact tree, and no role runs the complete
  gate after it, whatever a pending follow-up row proposes or an earlier
  order did ([operator direction, 2026-11-16](../evidence/WO-282/decisions.md#wo-282-d024--critical-errors-a-complete-run-after-a-document-only-edit-and-the-rule-that-none-ever-follows-one)).

  The tools say the same. Where a passing complete review row stands at the
  current code identity, recorded under the time limits in force, the
  closeout selection that the briefing and `worktree integrate` print says
  the complete run is satisfied by that row, with its time, and lists the
  document gate alone
  ([decision](../evidence/WO-284/decisions.md#wo-284-d009--the-closeout-selection-says-a-complete-run-is-satisfied-by-the-row-the-final-reviews-claim-would-consume)). At such an identity `npm test -- --review --again`
  prints the row, runs nothing and exits 0; only `--reason <why>` runs the
  selection again, and its row keeps the reason
  ([decision](../evidence/WO-284/decisions.md#wo-284-d010--a-complete-selection-forced-at-an-identity-that-is-already-green-needs-a-stated-reason-and-a-reused-suite-is-named-as-reused)).

  The document row binds the exact
  candidate tree, including current reports, decisions and generated indexes.
- **Scratch repositories (WO-188).** A nested repository outside the intake
  lane that the tracked tree does not declare as a submodule is scratch. An
  executor removes each before `implementation-ready` or `repair-complete`
  and never declares one; a completion with one present prints one advisory
  naming it. Release close removes any left after preservation verifies and
  records its path, its head commit and whether a remote held it; intake and
  declared submodules stay, an operator word through `--material` preserves a
  scratch repository, and teardown is never forced.
- **Comments (WO-188).** Where a comment stands, how long it and a test title
  may be, and how a message reads is
  [one table](15-what-each-document-says.md#code), a convention the writer
  follows and the reviewer reads against. A comment says what the code does or why, in
  words a reader who has not seen the order understands; an order, report,
  finding or decision identifier never leads or replaces that explanation,
  and a report-local label (a verification or final-review finding label, a
  bare decision number) never appears in code.

  The document gate refuses a new or changed comment line that breaks the rule
  on identifiers; the lines that carried one when the check was installed, all
  in edition-registered sources, pass by a fingerprint baseline in
  `docs/control/comment-baseline.json` that only shrinks: a baselined line that
  is edited without being fixed fails, and a file outside every evidence
  edition is never baselined.
- **Experiments (WO-196, WO-188).** An experiment happens when the work shows
  two credible ways to the same result that differ on a named axis, at any
  point in the order: the executor runs one bounded comparison and records
  both arms; when no such fork appears, nothing is written; an order may name
  an experiment for the executor to run. A lens is written down only when it
  changes what the role will do: before a material choice, name the traps that
  would change the action, what will be done about each, and the NoOp; where
  none applies, write nothing; at handoff, say whether the outcome matched.
- **Host resources (WO-185).** Dispatch registers the verified agent ancestor
  with one detached guard per user, shared across clones and exported instances
  through the operating system's per-user temporary root. The runner, guard and
  `node scripts/harness.mjs bounded -- <command>` use physical footprint budgets
  from `docs/control/budgets.json`: a gate gets one half of physical RAM,
  each task gets that gate share divided by the recorded host lane capacity,
  and all attributed DotLn trees get two thirds. Breaches kill the
  offending process groups before writing typed `memory-budget` incidents.
  Ledger and membership-publication failures are reported without preventing
  the stop or its task/gate result. Bare stops name the largest member and retain
  the group identity and cleanup attempts. `plan failures` counts a stopped
  PID/birth identity once across guard and runner incidents, separately from
  failed gate rows; historical incidents without that identity count as rows.
  macOS reads its footprint ledger, including nonresident memory; unavailable
  signals are named and readable signals remain active. The runner records
  sampled task and gate peaks, bounds output, retains failure diagnostics and
  stops its task groups on interrupt, termination and hang-up without recording
  a gate row. Every gate shares the host registry's weighted lanes: the first
  acquirer records the lesser of eight and half the logical processors, at
  least one, and later acquirers inherit that capacity. Nested gates
  suballocate the parent reservation validated at gate entry. Waits label
  each holder as this checkout, another checkout or checkout unknown, without
  exposing a checkout path. The gate row and summary report the union of lane
  waiting intervals separately from work; relation-specific unions can overlap.
  `node scripts/harness.mjs lanes` reads capacity and live holders without
  taking the lock or reclaiming records. The structural host check refuses
  a per-lane budget below the
  largest measured task RSS of the baseline passing runs. A wait-notification failure rejects acquisition after cancelling and
  draining its lock helper; it leaves no reservation or heartbeat behind.
  Swap growth triggers a footprint census relative to the last such
  census, so past growth alone does not force a lifetime of fast sampling.
  Signal ticks are one second and steady footprint censuses four seconds;
  startup, pressure and swap growth take earlier censuses. At the recorded
  3.4 GiB/s growth rate those intervals allow nominal growth of 3.4 and
  13.6 GiB respectively, plus census and cleanup latency (WO-185 D026).
  Run probes under the bounded wrapper, one process at a time. A probe's
  copy of a repository leaves out `.control-beacons` and guards per-file
  size: a Beacon group file is sparse and a recursive copy writes its
  logical size in full (two probe copies filled the host volume on
  2026-10-06; WO-187 D053) [2026-10-11 pass](../planning/passes/standard-pass-2026-10-11.md). The wrapper
  preserves argv, the caller's environment, working directory and ordinary exit
  status, with its deadline (900 seconds unless the root's time limits set
  another, `probe.command`) and bounded output tail; a
  memory-budget stop exits 125. On the measured
  macOS host, original-parent identities and inherited output-socket identities
  retain ownership through detached descendants, including unsampled double
  forks. The kernel recycles a freed socket's identity and descriptor number,
  so a runner or bounded wrapper publishes a descriptor watch only while it
  holds the captured endpoint open, and withdraws the watch from its monitor
  and registration before releasing that endpoint; the guard keeps a census's
  descriptor matches only for registrations still present after it. The
  census reads no process environments, arguments or file paths.
  A process that loses every descriptor mark before any observed ancestry edge,
  or an unwrapped bare tree with such an edge missing, can still escape polling.
  WO-185 records this limit; supervision is not absolute containment. Test
  commands attribute incidents to disposable fixture repositories. A guard
  that loses its `guard.json` record while still holding `guard.flock`
  republishes its own identity on the next census. A registration reuses that
  owner and retires any startup child that was never adopted, including on
  timeout; it does not leave a waiter behind. This recovery preserves the
  live guard's observation history (WO-217).

- **Outward artifacts (WO-063).** The [pure lint and stdin CLI](../evidence/WO-063/implementation.md)
  check the public vocabulary and report absent local coverage as
  `unavailable`. The instance can [choose naming checks](../KIT.md#choose-which-naming-checks-to-use)
  for each registered repository, including leaving them to its team.
  The private screen and the checks for internal identifiers run under
  every choice. The [pull request form](15-what-each-document-says.md#pull-request)
  limits a version 2 title to 90 characters by default, including any prefix.

  A word can name a private system in one repository and describe ordinary
  work in another. Put public words that need a reader's judgment in
  `reviewTerms` in `docs/control/outward-vocabulary.json`. For one kit
  release the older `terms` key means the same thing. At target publication,
  check the reported lines in the composed body, including the Change
  table and target checks. Confirm them with `--confirm-terms sha256:<digest
  of the composed body>`. A change to that body needs a new confirmation.

  The ignored [local list](../KIT.md#the-local-terms-list) also covers
  commit messages and pull request text. A `refuse` match stops publication.
  A `context` match in a target order needs the same confirmation as a
  public review word. A planning pass into a target stops on either match.
  An unmarked line outside a section is context, and `review:` means
  `context:`. For committed files, a launchpad publish, an export or a
  receipt, the screen lists context matches by file and line. The stage
  reads each line beside its list entry and states how many it read
  ([WO-276-D008](../evidence/WO-276/decisions.md#wo-276-d008--the-lists-two-classes-and-the-runs-a-match-joins-across-step-a1);
  [WO-276-D010](../evidence/WO-276/decisions.md#wo-276-d010--where-each-screen-lists-a-context-mode-match-steps-a2-to-a4)).

  Keep launchpad identifiers out of target branches, commits, comments and
  requests. The `identifier.launchpad` rule covers `WO-NNN`, `WO-NNN-DNNN`,
  `FUP-<16 hex>`, `VER-NNN`, `FINAL-NNN`, `REVIEW-NNN` and `WS-NNN`.
  The kit exempts the records it moves, a release's order title and its
  closing line from that rule alone. A Change row for a path already on
  the target's base is exempt from vocabulary checks. The match must fit
  entirely inside the exempt text.

  Either list may be empty. Private findings keep the line range and hide
  the term and its columns. Diagnostics also hide paths and other matched
  text on those lines. The rule, starting line, section and private mode
  locate the review item. The publication log and session journal record
  the confirmed digest, match count and actor attestation (WO-227).

  Target review and publication read the vocabulary in the main checkout.
  Publication also checks that the registration and grant match their
  committed versions. Merge changes to those files through a pull request
  before publishing an order that needs them.

- **Compose adjacent repair with decision evidence.** The executor/fixer
  equips [Adjacent Repair and Decision
  Receipts](05-pattern-library.md#executor-supports-adjacent-repair-and-decision-receipts)
  independently [operator default, 2026-09-08](../lineage/idea-ledger.md). Adjacent Repair prefers a bounded fix to an encountered bug;
  neither pre-existing origin nor omission from the original assignment is by
  itself a reason to defer. A repairable defect in the order's declared surfaces stays in the order and may fail a criterion it breaks; outside both criteria and surfaces, board its reproduction. Decision Receipts records the chosen option,
  evidence, rationale, rejected options and reasons, plus the reversal condition
  for a deferral. Decide and continue within the authorized effects; ordinary
  scope judgment is not a new operator approval step. The existing bounded Boy
  Scout, permission and verification supports retain their limits. Evidence of
  ambiguity, excessive risk, an unrelated change or missing authority can still
  justify a named deferral; merely noticing imperfection does not require work.
  Follow-up Queue records a diagnosed fix as next work. Intent to Act announces
  the concrete action in chat. At a safe tool boundary, Operator Check-In reads
  available messages and runs `npm run adjacent -- list` before starting the
  next item in the same turn. Apply veto, priority, scope, known-issue and
  deferral messages first. A queue change invalidates the prior check-in.
  Chat and channel observations are actor-attested.
  [WO-289-D003](../evidence/WO-289/decisions.md#wo-289-d003 "Core evidence")
  Equipped duties run at entry, including the initial Intent to Act announcement.
  Settle routine version, waiver-route, live-episode, regeneration and reinstall questions within existing authority. Every phase owns its decision, including no-op or deferred: record the evidence, tradeoffs and reopening condition instead of asking the operator to arbitrate implementation or change criteria [WO-219-D003, 2026-10-23](../evidence/WO-219/decisions.md#wo-219-d003--own-decisions-in-every-phase). An unmet criterion of one of the five defect classes is recorded unmet in the handoff ledger with its class named for the verifier, who records the defect; nothing is asked of the operator [WO-249].
  Ordinary `next`/`fix` projects installed equipment and queue state without
  requiring a named-support prompt. Completion advises about queued/running items;
  complete them or record an explicit disposition, with a public FUP for deferrals.
- **Release assignment is opt-out.** Prepare the classified next release and
  update its source claim unless the operator specifies no release
  [operator default, 2026-09-04](../planning/passes/work-order-index-activation-2026-09-04.md). `npm run release -- prepare` completes a missing
  activation target in the heading and README claim and records the base and
  classification in the order's decisions; do not repeatedly ask for routine
  release assignment. Retiming an existing target
  and publishing still follow their separate authority rules.
- **Automate recurring procedure.** Prefer an existing executable helper for
  a mechanical step [operator direction, 2026-09-04](../planning/passes/work-order-index-activation-2026-09-04.md). When authorized work
  exposes a recurring manual sequence, projection, or handoff, move the smallest
  useful increment into a command, generator, fold, or guard and check its
  normal and consequential failure paths. Keep judgment at the point that
  needs it. Work beyond the current authorized scope becomes a bounded
  candidate through the existing nomination process. Judge the result by the
  repeated work and coordination it removes; a new checklist or approval ritual
  is not an automation outcome. Apply the existing scope and authority rules.
- **Evidence gates over prose.** Completion claims require the work order's
  evidence: passing tests you ran, output you captured, behavior you witnessed.
  Read your own diff before reporting. Never infer completion.
- **Reading a follow-up in order.** A prompt may carry the line
  `DotLn: at hook observation time <time>, this session had no recorded Stop after its preceding prompt.`
  The UTC time is when the hook observed the current message. The preceding
  prompt can be an operator message, a task notification or a worker hand-back.
  The hook omits the line after a Stop, a transcript interrupt or a fresh
  session start, on host notifications and hand-backs, and when it cannot
  read the journal or the transcript after that prompt. The operator's send
  time, whether a turn was running, and what either party had seen remain
  unknown. [Decision](../evidence/WO-335/decisions.md#wo-335-d003 "Core evidence")
  - _Whose a task notification is._ It is the host's where the host queued
    it under its own command mode. One queued under no command mode is the
    host's where it names a background task whose dispatch this session's
    journal holds, and the journal holds no end of that task read from
    before the notification was queued. For a worker resumed by message, an
    end from before the resume does not count. Otherwise it is read as the
    operator's message: it names a task the session did not start, or one
    whose end the journal already holds. Where the transcript holds no row
    for the prompt yet, its form decides, and that form is one whole
    notification with one closing tag.
    [Decision](../evidence/WO-290/decisions.md#wo-290-d004--a-notice-enqueued-with-no-command-mode-is-the-hosts-where-the-sessions-journal-bears-it-out "Core evidence")
- **Gate durations at a prompt or Stop.** To report this session's gates,
  the hook selects rows for its work order from the dispatch start onward.
  Before dispatch it uses the first journal entry, or the observation time
  for an empty journal. It opens gate files whose modification times could
  cover that interval, allowing two seconds for rounding, then checks each
  row's recorded time. A damaged eligible file makes the session facts
  unavailable. A dispatched Stop can also consult earlier evidence to check
  completion at the current code identity and count runs across a resumed
  phase. [Session facts](../evidence/WO-341/decisions.md#wo-341-d002 "Core evidence")
  [Completion and accounting](../evidence/WO-341/decisions.md#wo-341-d004 "Core evidence")
- **Never guess — observed facts and advisory measurement (WO-141).** The
  briefing, Claude prompt context and Stop advisory print the clock, journaled
  background dispatch times with last observed state and elapsed time, gate
  durations, and usage counters with source and cutoff. Missing values remain
  `unknown` with a cause. Within a dispatch, the earliest terminal observation
  fixes a task's state and elapsed time; later statusless reads, errors or stops
  cannot restart it. A message that resumes a finished worker does: the worker
  counts as running until a notice names that message as the call it answers,
  and a repeat of an earlier notice ends nothing
  ([decision](../evidence/WO-351/decisions.md#wo-351-d009--an-ending-belongs-to-the-message-it-answers)).
  Claude's prompt hook reads native task notices directly
  when the transcript has not yet flushed them. Bounded terminal notice
  envelopes also journal as host messages and are excluded from operator
  intervention counts. A background worker's hand-back journals as the
  host's by its envelope whatever the transcript says, because the host
  queues it in the operator's prompt mode
  ([WO-259-D008](../evidence/WO-259/decisions.md#wo-259-d008)). Otherwise exact
  transcript authorship takes precedence; unmatched
  prompts and queue-operation enqueues without a command mode remain
  unattributed. It uses the prompt boundary's time until an earlier transcript
  timestamp is observed, which can shorten the recorded terminal elapsed time.
  The same scoped parser handles both sources and retains only hashed task
  joins, status and time. A lexical estimate marker attached to a number,
  duration or clock time in final assistant text is journaled with the observed
  quantity when unambiguous, otherwise `unmeasured`; quotes, fenced code and
  dotted version numbers such as 2.1.312 are exempt
  ([WO-235-D060](../evidence/WO-235/decisions.md#wo-235-d060)). Its correction
  is delivered once at the next boundary. This holds no turn, refuses no action
  and causes no Stop re-entry. Codex has no Stop hook:
  lifecycle and briefing output run the same scan over already available final
  messages and their handoff text; a later final answer waits for the next
  boundary. The journal counts typed `correction:` events and hedges by order,
  phase and explicitly named unit: never guess, accuracy over sycophancy
  (`correctness-over-sycophancy`), `anti-oscillation`, and the ban on over-literal
  or malicious compliance (`fail-conservative-correction`). Untyped corrections
  and unmarked guesses are outside this lexical count. The meter's
  shifting-the-burden row counts these events (from the order's `meta.json`
  once its journals are gone) and prefixed or off-ramp operator directions,
  without automatic consequence.
- **Recovery point before destruction.** Never run `git checkout .`,
  `git restore .`, `git reset --hard`, `git clean` (any flags), or
  `git stash drop` in a work-order worktree. Until final review, the
  deliverable, every `VER-NNN`, and the order's control segment are typically
  uncommitted, and `docs/intake` is gitignored single-copy raw material that is
  in no commit at all. Valid control transitions and `npm run resume --
  checkpoint` create the only pre-final-review checkpoint commits, as local
  `refs/dotln/checkpoint/...` refs; an order in parts records one with that
  command at each part's end, and its standing file names the ref and commit
  ([WO-276-D020](../evidence/WO-276/decisions.md#wo-276-d020--the-checkpoint-action-records-a-recovery-point-and-appends-no-event-step-a16)).
  Do not add hand-written checkpoint commits to the work-order branch. Before
  any rollback, preserve the current dirty tree with a named
  `git stash push --include-untracked -m 'WO-NNN recovery before rollback'` and
  never drop that stash. Git's stash stack is shared across every worktree of
  this repository, so a concurrent session can reorder or consume entries;
  re-find yours by its `-m` tag, never by `stash@{n}` position, and restore with
  `git stash apply`, not `pop`. Restore only from the exact latest checkpoint
  ref the current control projection advertises, or a later one the order's
  standing file names, and say in your result which recovery point you used. Ignored intake is outside both mechanisms and must be
  backed up separately.
- **Verification artifacts are immutable and numbered.** Verifiers write to
  `docs/verifications/WO-NNN/VER-NNN.md`; the first pass is `VER-001.md` and
  every re-verification creates the next number instead of replacing a prior
  report. The original `docs/work-orders/WO-NNN-*.md` remains scope authority. A
  repair episode reads both that original work order and the specific
  verification artifact it was dispatched to fix. A verifier reads the original
  work order, the subject diff, and prior reports needed to establish whether
  findings were repaired, then writes a new report. Final review reads the work
  order and the full numbered verification sequence; no actor treats a verifier
  report as permission to expand scope.
- **We are driving the car while we are still building it.** This project uses
  its own process to build that process; the machinery under construction is
  also the machinery in force. Four consequences bind every session: _Time-index
  the standard._ Judge a past artifact against the process that existed when it
  was made, not today's — and say which you are applying. A missing artifact
  whose convention had not been invented yet is not a defect. _The excuse has a
  hard boundary._ "We were still building it" explains absent **process**
  scaffolding. It never excuses a **behavioral or evidence** defect: a test that
  does not test, a guard that does not guard, work that was lost. Process
  immaturity is not an evidence exemption, exactly as "small script" is not one.
  _Expect retroactive non-compliance._ Every hardening makes prior work look
  non-conforming. Record the discontinuity as a dated migration note where a
  reader will hit it; never back-fill artifacts to make history look tidy.
  `docs/verifications/README.md` already does this ("Do not fabricate it to make
  the sequence appear complete") — that is this rule in practice. _Prefer
  forward-only enforcement._ A new guard binds new work. Do not retroactively
  invalidate merged work unless a real defect is demonstrated. _Disclose a
  self-referential instrument._ When the machinery you use to do your job — the
  control log, a lifecycle script, a generator — is itself part of the
  deliverable you are judging, say so explicitly in your report, and verify that
  machinery independently rather than trusting it because it appeared to work. A
  broken instrument records the finding that it is broken. This is not
  hypothetical: `VER-001` was allocated and its verdict recorded through
  `scripts/resume.mjs`, a WO-003 deliverable under verification in that same
  report. **This is a disclosure duty on the verifier, not a reason to avoid
  using new machinery.** Dogfooding a tool in the work order that built it is
  how it hardens, and refusing to would ship control planes nobody has driven.
  Abstain only in the narrow case where the instrument's correctness is itself
  the question _and_ its failure would be silent — you do not verify a checksum
  tool with itself. Prefer instruments that fail loudly; an append-only log with
  a regenerated projection is safe to dogfood precisely because corruption shows
  rather than producing a plausible record.
- **Decided means sourced, not frozen.** A decision record names the
  operator dispatch that made it and the condition that reopens it
  [operator correction, 2026-09-09](../lineage/idea-ledger.md). Do not relitigate a decision for lack of new
  material; reopen it when evidence the meter or a session records bears on
  that condition, or when the operator says so, and reopen it as a new
  decision record proposal, never an in-place edit. A rule that a decision
  can never be revisited is inertia written into the repository and is
  itself the defect; `docs/lineage/resolutions.md` and `docs/decisions/` close
  questions on their recorded terms, not forever. Exception:
  each ADR carries an appendable **Amendments** section for notes within the
  decided constraints (a dev-dependency, a tooling choice) — appending there is
  not an edit of the decision.
- **Precedence.** When a work order's authority clause conflicts with a standing
  duty in this guide, the work order wins; note the skipped duty in your result
  as an open question. Doc-only work lands directly on the working branch the
  operator gave you — code goes to worktrees/branches per the isolation rule.
- **Decision write-back.** Lifecycle decisions and corrections go in
  `docs/evidence/WO-NNN/decisions.md` with dispatch source, evidence, rejected
  alternatives and reopening condition; `npm run meta` builds the decisions
  index and reopen candidates. Update affected product docs in the same pass.
  The ledger holds the operator's own ideas; a planning pass's synthesis
  lives in its planning document (operator direction, 2026-10-13). An inherited
  pre-2026-09-09 ledger-entry duty is discharged by the decisions file and its
  index row; the work-order index marks this substitution. WO-084 retains its
  separately authorized byte-preserving historical migration.
- **Isolation.** The main checkout is the control plane. Product changes remain reviewed through branches/worktrees; a session may
  plan, build, bootstrap and publish on main under its writer reservation; verify `pwd` and repo root before any
  git operation. One writer per worktree is enforced by the generated hook's
  reservation, keyed by the session and its harness process. A session refused
  for a foreign reservation runs `node scripts/harness.mjs writer --show`, as
  that exact command, to name the holder: a dead holder, a zombie among them,
  is reclaimed automatically at the next write and two sessions racing for the
  same dead holder admit exactly one writer; the refused session may also run
  `node scripts/harness.mjs writer --release`, which retires a dead holder's
  reservation without force; a live one must finish, and only an operator
  forces a live owner's release from a terminal (`--force`; a release acts
  only on the holder it judged) (§Operator recovery controls). The branch name
  is not a writer predicate. A second live writer still refuses;
  unclassified tools and command shapes delegate to host permissions.
- **No new dependencies** without a one-paragraph note in the relevant decision
  record. The kernel stays framework-free, period.
- **No config mutation of safety boundaries** (git config, hooks, permissions,
  secrets) unless the work order explicitly authorizes it. Non-safety `.claude/`
  and CLAUDE.md refinement may grow iteratively — one line in the config log
  (docs/README.md) per change; a decision record only when a safety boundary
  moves.
- **Configuration layers** (scope × volatility): shared-stable facts in
  committed project docs/settings; machine-local facts in uncommitted local
  files; path-scoped instructions only once the area exists; the bottom layer is
  executable code and tests, which progressively absorbs the prose layers above
  it (ADR-0001's strangler loop).
- **Boundary rules** (from CLAUDE.md): nothing employer-derived enters this
  repo. Ordinary raw ideation is synthesized; exact operator-authored public
  draft text is filed only with explicit direction and recorded provenance. Both
  use the locked Clean Room floor, and anything that smells proprietary is
  flagged rather than incorporated.
- **Projection boundary.** Launchpad identifiers and private terms stay out
  of artifacts consumed outside the system (PRs to other repos, generated
  reports for third parties); whether a DotLn term reads as jargon in a
  target's context is the reviewer's judgment, never a ban on the English
  word [operator correction, 2026-10-21; the Outward artifacts bullet](../planning/passes/fork-notes-and-operator-questions-2026-10-21.md).
- **Use the destination's conventions.** Core prefers a gitmoji shortcode
  for its own PR titles. Where the repository uses one, choose from
  the [full gitmoji catalog](https://gitmoji.dev/) for the current change's main
  purpose. Use its more specific choices where they fit; explore beyond the
  familiar feature, documentation, and fix defaults. Relevance takes priority
  over novelty, with no forced rotation or ban on repeating a good choice.
  Core's hand-authored commits stay plain. A squash merge can inherit
  the title's icon. Leave merged commits intact.
- **Write PRs and commits for the reviewer.** Apply the
  [publication guidance](08-publication-compiler.md#prs-and-commits): name the
  change in the title, summarize its effect and relevant validation in the body,
  and explain consequential complexity and tradeoffs with enough detail for
  review. Link the full evidence. Derive wording from the current diff; previous
  titles are not templates. At final review, commit distinct coherent changes
  separately, keeping each change's necessary tests and documentation with it.
  One work order does not imply one commit. Check the staged diff for each commit
  and confirm that the completed series contains exactly the reviewed state.
- **No ratchet creep.** Ratchet creep is one-way drift in a soft-bounded
  property across consecutive artifacts (the length of a title, report, PR
  body, or release notes; the number of sections, checks, disclosures, or
  options; the amount of ceremony) caused by sizing each new instance against
  its immediate predecessor plus a margin instead of against its own content
  and the governing standard [operator correction, 2026-09-07](../lineage/idea-ledger.md). No single step looks
  wrong; the series does, and an operator correction only resets the level
  before the drift restarts. Merged PR titles show the shape: 5–10 words for
  the first sixteen, 98 by the twentieth after, 12 at the operator's first
  correction, 28 nine PRs later. The defect is the drift, not any particular
  size.

  Size every artifact from its content and the standard, never from the
  previous instance; before writing one in a series, compare with the whole
  series and the operator's corrections, not only the newest entry; when the
  last three entries rose monotonically, cut below the series median instead
  of matching the newest; an operator correction sets a permanent level,
  measured from the corrected instance. This binds every authored series:
  titles, commit subjects, PR bodies, release notes, verification and
  final-review reports, checklists, receipts, and replies to the operator.

  The same holds for shape: [What each document says](15-what-each-document-says.md)
  gives every document a role writes its parts, what each part says and the
  most it holds, and a writer fills them in and adds none. The previous
  instance is never the source, no finished example is kept to copy, and a
  form grows only on the operator's word. A document that page does not name
  takes the form nearest to it, its writer names the gap in a decision, and
  the next planning pass answers it (operator direction, 2026-12-15, ignored
  captures SHA-256
  `ccd117c875809982887e0c4bd0d8a89480aecd4abe54c20ed9df94bfc491ba4c` and
  `0e8e53f8c678a07ca89420db31a8932cc8d09a656331322b3c0c40d55442b7a7`;
  [the 2026-10-21 pass](../planning/passes/fork-notes-and-operator-questions-2026-10-21.md)
  holds the earlier rule).

  Correct drift at the form or the check. For example, a rendered pull
  request always ends with its process meter where the meter is installed.
  The release helper still moves a misplaced meter in a hand-written body
  from an older review.
- **Answer the operator before acting.** Say how you read the message and
  what changes in the work. Reply in visible chat text before the next tool
  call. A message that opens a turn gets one short paragraph. During the
  work, write only the reply in one sentence under 200 characters. When it
  arrives alongside a tool result, answer before acting on the result.
  [Reply length and delivery](../evidence/WO-344/decisions.md#wo-344-d003 "Core evidence")
  [Role and prompt controls](../evidence/WO-342/decisions.md#wo-342-d005 "Core evidence")
  [Replies the host keeps and replaces](../evidence/WO-342/decisions.md#wo-342-d036 "Core evidence")

  Claude's API can return a longer note written between tool calls as a
  progress update, and Claude Code then shows the operator the API's summary
  of it in place of the session's words
  ([progress updates in Claude's API](https://platform.claude.com/docs/en/build-with-claude/thinking)).
  In the sample from Claude Code 2.1.332 to 2.1.337, the longest such reply
  kept below 200 characters was 199, and a reply of 2,344 that held a table
  also stayed as written. The stored summaries give no original lengths.
  All 75 notes after typed prompts stayed as written, including 15 that
  measured 209 to 486 characters. No marked row followed a response's last
  tool call in the sample. [Measurement limits](../evidence/WO-342/decisions.md#wo-342-d044 "Core evidence")

  For a simple observation, acknowledge the specific point from the message
  itself. The worktree checks can follow that sentence. Give progress details
  when asked. Answer messages delivered together once, against what the
  operator could see when they wrote them. Save a longer explanation for the
  last message of the turn. Carry out a request whatever its grammar. On an
  explicit stop, pause or wait, start nothing more. Otherwise take the next
  step you can name, running long commands in the background so the host can
  deliver another message between calls.
  [Guidance for observations](../evidence/WO-342/decisions.md#wo-342-d024 "Core evidence")
  [Acknowledging an observation before checking the worktree](../evidence/WO-342/decisions.md#wo-342-d031 "Core evidence")

  A question about cost, time or a rule calls for the evidence behind the
  current course or the change that evidence warrants [operator
  clarification, 2026-11-04, in
  the 2026-11-03 pass](../planning/passes/recurring-failures-and-queue-drain-2026-11-03.md).
  Only the operator can authorize dropping a check, lowering a standard or
  narrowing scope [operator correction,
  2026-09-07](../lineage/idea-ledger.md). An answer needs no prefix.
  `conversation only:` marks a message that changes no work
  [[WO-126-D019](../evidence/WO-126/decisions.md#wo-126-d019), 2026-09-10].
  [Question and waiver decision](../evidence/WO-254/decisions.md#wo-254-d009--a-question-is-a-smell-with-two-pathways-classed-by-form-and-never-by-meaning "Core evidence")
- **What reaches the session.** The Claude prompt hook journals an unprefixed
  message ending in a question mark as `question`. That class records its
  form and decides no answer, waiver or rule. For an operator prompt with
  no recorded Stop since the preceding prompt, the hook gives the time of
  its observation, then a reminder to answer everything delivered together
  once, in one sentence under 200 characters before the next tool call.
  This shorter context keeps the message's
  own dispatch, control or quality-pass guidance, the declared daily-use
  figure and any pending measurement advisory. A prompt that opens a turn
  keeps its facts block. [Role and prompt controls](../evidence/WO-342/decisions.md#wo-342-d005 "Core evidence")

  When a Claude Code session's own tool call ends, the hook checks
  prompts recorded after the turn opened and before the call began. It
  hands over messages still queued in the transcript, in order, with
  their observation times. Overlapping calls take messages in start
  order. A matching result in the transcript can close an earlier call
  even when its end hook never ran.
  [Call outcomes](../evidence/WO-344/decisions.md#wo-344-d016 "Core evidence")

  Every call gets this check, whatever else the hook cannot record about
  it: an MCP call, a failed call, a Read of an image or outside the
  worktree, a call made below the root, and a result that is a list or
  plain text. The check comes after the hook's other observations and
  before its timing row, and a failed observation keeps its own
  advisory.
  [Calls the hook cannot otherwise record](../evidence/WO-344/decisions.md#wo-344-d042--every-own-call-that-ends-hands-a-waiting-message-over "Core evidence")
  [Result shapes](../evidence/WO-344/decisions.md#wo-344-d043--a-tools-result-decodes-whatever-its-shape "Core evidence")

  A call leaves the message to the next one when the host runs no end hook
  for it, as when a rule denies it, when its start has no journal row, or
  when its hook cannot load, read its input or finish in time. A runtime
  whose bytes differ from the hook's pins hands nothing over either.
  [What still waits a call](../evidence/WO-344/decisions.md#wo-344-d046--four-kinds-of-call-still-leave-a-message-to-the-next-one "Core evidence")
  [A runtime that fails its pins](../evidence/WO-344/decisions.md#wo-344-d055--a-runtime-that-fails-its-pins-hands-nothing-over "Core evidence")

  A user row or a queued-command attachment can deliver a waiting
  message, and takes the oldest copy waiting in those words. A message
  that the operator takes back with the Up key leaves a `popAll` row in
  its words, which ends its wait and delivers nothing. The
  auto-continuation that Claude Code queues after an API error can arrive
  as a row the host marks as its own. Other such rows, including a peer's
  message, deliver nothing. A host-authored row is never a new operator
  message.
  [Copies in the same words](../evidence/WO-344/decisions.md#wo-344-d049--a-delivery-takes-the-oldest-copy-waiting-in-its-words "Core evidence")
  [Messages taken back](../evidence/WO-344/decisions.md#wo-344-d050--a-message-taken-back-is-no-longer-waiting "Core evidence")
  [Host rows](../evidence/WO-344/decisions.md#wo-344-d024 "Core evidence")
  [Peer rows](../evidence/WO-344/decisions.md#wo-344-d028 "Core evidence")

  A blocked Stop can send the session back to work. Delivery of an
  earlier queued message can also start a turn without a new prompt
  hook. In either case the first prompt recorded during the work is
  eligible for delivery. A message whose prompt hook has yet to run, or
  whose enqueue holds no text, remains invisible to the tool hook.
  [Turn openings](../evidence/WO-344/decisions.md#wo-344-d017 "Core evidence")

  An interrupt ends a turn without running a Stop hook. The later of
  the last interrupt and the last accepted Stop bounds the new turn.
  A queued message can open that turn even if it waited through several
  turns with no tool call. Claude Code can deliver a waiting message with
  a call's result, so the hook looks back through those turns to the
  latest one that made a call.
  [Queued openings](../evidence/WO-344/decisions.md#wo-344-d026 "Core evidence")
  [Later boundaries](../evidence/WO-344/decisions.md#wo-344-d029 "Core evidence")

  Claude Code drops its queue when a session ends but leaves the old
  rows in the transcript. On startup, resume or clear, the session hook
  records a turn reset so that an old enqueue cannot take the delivery
  of a new message with the same words. Compaction keeps the turn open.
  If the runtime cannot load under a recovery control, the generated
  hook writes the reset directly to the session journal. The control
  response stays the same even if the journal is unavailable.
  [Session starts](../evidence/WO-344/decisions.md#wo-344-d056--a-sessions-start-ends-the-turn-and-empties-the-queue "Core evidence")
  [Recovery without a runtime](../evidence/WO-344/decisions.md#wo-344-d060 "Core evidence")

  A user row that Claude Code marks `queued` shows that the queue opened
  the turn, whatever words it holds. A queued command runs its prompt
  hook as it opens the turn, so its receipt is that turn's first. A
  message still queued behind the command belongs to the turn before, and
  Claude Code delivers it.
  [Openings in other words](../evidence/WO-344/decisions.md#wo-344-d051--the-queue-can-open-a-turn-in-other-words "Core evidence")

  Two identical messages can open successive turns, one delivery each.
  When a queued delivery opens the turn, the hook pairs the remaining
  deliveries with the queue before excluding older messages from
  hand-over. A fresh start excludes older enqueues first so a cancelled
  message cannot take a new message's delivery. A user row marked `typed`
  can repeat a cancelled message word for word and still open a fresh
  turn.
  [Repeated words](../evidence/WO-344/decisions.md#wo-344-d027 "Core evidence")

  Claude Code runs the prompt hook when the operator types a message.
  If a queued message opens the turn, its prompt was already recorded
  in an earlier turn. Its delivery belongs to that earlier message even
  if the operator types the same words again before the first tool call.
  Each repeat keeps its own observation time. The hook skips copies
  delivered before that observation and checks whether the repeat itself
  was delivered. Claude Code can write the repeat's enqueue on either
  side of the observation.
  [One receipt per message](../evidence/WO-344/decisions.md#wo-344-d030 "Core evidence")
  [Interrupts and repeats](../evidence/WO-344/decisions.md#wo-344-d036 "Core evidence")

  A prompt recorded without a transcript position still counts. This
  happens with runtimes before v1.10.0 and when the session hook stops
  before it reads the transcript, as when a hold refuses a dispatch
  phrase. The tool hook then reads from the beginning and places the
  prompt before the first row stamped later than its journal time. An
  older stamp shows no order, since Claude Code stamps a delivery with
  the time its message was typed.
  [Receipts without a cursor](../evidence/WO-344/decisions.md#wo-344-d031 "Core evidence")
  [Placement by time](../evidence/WO-344/decisions.md#wo-344-d052--a-deliverys-stamp-is-the-time-its-message-was-typed "Core evidence")

  A directly typed opening can already have its own user row in this
  turn. That row accounts for the opening and leaves a later repeat
  waiting. A delivery before the turn began cannot do that.
  [Typed openings](../evidence/WO-344/decisions.md#wo-344-d036 "Core evidence")

  A missing transcript, a task notification or a worker report causes no
  hand-over. A transcript row that Claude Code is still writing counts as
  not there yet. A row that was half written when a prompt's hook read the
  file counts as one that hook did not see, so it can still be that
  prompt's own. A damaged row hides every message before it.
  [Rows read in part](../evidence/WO-344/decisions.md#wo-344-d054--a-hook-has-not-seen-a-row-it-met-half-written "Core evidence")

  Each receipt identifies the prompt without storing its text. The notice
  that the host's later copy needs no second answer precedes the message
  so it stays visible in a preview.
  [Long messages](../evidence/WO-344/decisions.md#wo-344-d018 "Core evidence")

  Unequipping `question-pathways` removes the prompt reminder and the
  answer instructions from the hand-over. The observation, message and
  notice of later delivery remain. Codex supplies the rule through role
  text. Copilot shares the hook registration. The hand-over runs only on
  Claude Code. [Delivery and rule election](../evidence/WO-344/decisions.md#wo-344-d003 "Core evidence")
- **When a dispatched session waits.** A session waits at turn end when
  the operator asks it to, when only the operator can clear a block, or
  when a task of its own is running and no other step is available. For
  an operator-only block, state the block and the line that clears it once.
  The router ends its turn when the host must run the operator's command.
  [WO-289-D003](../evidence/WO-289/decisions.md#wo-289-d003 "Core evidence")
- **What Stop records.** The finish row records `dispatchUnfinished` for an
  executor, verifier or reviewer whose expected completion event is still
  outstanding, `tasksRunning` for this session's witnessed live tasks,
  `operatorSince` for the class of its latest operator message after dispatch,
  and `operatorInTurn` for what the operator wrote in the turn that is ending.
  The opening instruction starts the observation. Worker hand-backs and the
  host's task notifications contribute no operator message; a notification
  that _Reading a follow-up in order_ reads as the operator's is one.
  [WO-289-D004](../evidence/WO-289/decisions.md#wo-289-d004 "Core evidence")
  - _The turn's reading._ The turn that is ending began after the latest of
    three: the dispatch, the journal's last row that ends a turn, and the
    last interrupt the transcript holds. A transcript that cannot be read
    leaves the first two to decide.
  - _What `operatorInTurn` holds._ It is null where the operator wrote
    nothing in that turn. Where each message in it was a question or a
    `conversation only:` message, it is the class of the last. Otherwise it
    is the class of the last message that was neither, whatever followed
    it, so a question after a stop does not undo the stop. It is `unknown`
    where the journal does not hold the whole dispatch: neither a row
    written before the dispatch began nor the row that opened the dispatch
    is followed to the journal's end by rows that can all be parsed. The
    hook that begins a dispatch records its start, as `opensDispatch`, on
    the first row it writes; a binding that keeps an earlier start opens
    nothing. A missing or empty journal does not hold the whole dispatch,
    and neither does one whose earlier rows are gone and which a later hook
    began again; such a journal cannot show what the operator wrote or
    whether the dispatch already asked.
    [WO-290-D013](../evidence/WO-290/decisions.md#wo-290-d013--a-journal-that-does-not-hold-the-whole-dispatch-asks-nothing-at-any-stop "Core evidence")
    [WO-290-D019](../evidence/WO-290/decisions.md#wo-290-d019--a-journal-the-dispatchs-own-hook-began-holds-the-whole-dispatch "Core evidence")
  - _When a turn ends with a dispatch unfinished._ With work owed, zero
    running tasks and an `operatorInTurn` of null, `question` or
    `other step`, the hook names the order and phrase in one line and lets
    the turn end. Where the root elects `continue-unfinished-turn`, the
    first such Stop of a dispatch asks the host to continue the turn
    instead, and its row records `continuationRequested: true`.
  - _What a session that is sent back reads and holds._ The request
    carries one rule: where the operator told the session to stop or wait
    and has not since told it to go on, it says so in one line and ends the
    turn; otherwise it takes the route it would recommend and goes on, or
    says in one line what only the operator can do. A session that is sent
    back keeps the worktree's writer reservation, or takes it where no
    session holds it.
  - _When the hook asks for nothing._ The host reports the turn as already
    continuing from a Stop hook; an earlier Stop of the dispatch asked;
    another session holds the writer; or the order's plan is proposed and
    not approved. Each such Stop prints the line, releases the session's
    writer and records `continuationRequested: false`. An `operatorInTurn`
    of `unknown` gets neither the request nor the line, with the same row
    and release.
    [WO-290-D005](../evidence/WO-290/decisions.md#wo-290-d005--the-stop-path-asks-once-from-recorded-state-and-the-writer-stays-or-is-taken-only-at-the-stop-that-asks "Core evidence")
  - _When a record cannot be read._ The hook asks nothing, prints no line
    and reports the failure in place of its summary. A completion check
    that throws leaves a row with `continuationRequested: false` and
    releases the writer. So does a control log that cannot be read, whose
    row holds `dispatchUnfinished: null`. A reservation that cannot be read
    leaves the same row as a check that throws, and the release fails with
    it. A journal that cannot be read fails the hook before it judges the
    Stop: no row is written, and the reservation stays as it was.
    [WO-290-D009](../evidence/WO-290/decisions.md#wo-290-d009--round-1-of-the-review-ladder-sixteen-findings-thirteen-fixed "Core evidence")
- **Process budget.** Compare total work and waiting against the failure a
  mechanism prevents [WO-132, 2026-09-15](../evidence/WO-132/decisions.md). `npm run meta` prints each closed
  order's Cost promise beside available observed gate/usage rows and their
  cutoffs. Explicit measurable shortfalls are planning inputs; ambiguous or
  missing observations are unknown. No cost, duration, context or token
  observation refuses a command or completion. Entry/handoff usage is recorded
  when available, never substituted from another session or invented as zero.
  Counters and final timings stay in ignored local observations and the
  response; reports may cite them without causing a product-gate rerun.
  A pull-request body's final meter block carries one table for that order,
  with a row per dispatch role and eight columns: dispatch, wall clock,
  tokens, USD, commands, steps, bound stops and bound acceptances. Each cell
  holds one value; missing observations say `unknown`, and durations use
  `N h M min`. Below it, each comparable metric has one sentence naming the
  latest closed order before the subject in the collector's selection and
  the difference between their order totals, in that metric's unit. An open
  order is never the reference; no available closed predecessor means no
  comparison. The six-order Work table, per-cell deltas and omission footer
  are absent from the body. `npm run meta` retains all collected metrics and
  labelled previous-order deltas in its terminal text, with a dispatch table
  for the latest open order. Release preparation replaces an existing meter
  block for its named subject; regenerating a closed subject uses its own
  rows when it is in the collector's selection.
  [Decision](../evidence/WO-248/decisions.md#wo-248-d002).
  Usage, meta and console actor projections apply canonical `RecordCorrected`
  fields while retaining the original events and correction evidence. A
  per-order meter snapshot records the path and SHA-256 of each retained usage
  copy fully represented in its totals. After later usage arrives for a closed
  or withdrawn order, a linked worktree can explicitly refresh its snapshot
  with `npm run meta -- --write docs/evidence/WO-NNN/meta.json`, reading retained
  copies and current usage from its registered main checkout. The command writes
  only the caller's snapshot and preserves historical metrics and cutoffs. It
  refuses missing previously carried copies; mixed or unreadable copies remain
  retained. Pruning still requires the final copy digest in a committed snapshot,
  so a changed late copy cannot be pruned against an earlier proof.

  For both handoffs and judgments, record process cost in the `cost` field
  of the `PhaseResult` record. The dispatch briefing gives the session id
  and the exact `node scripts/harness.mjs usage <session>` command. Record
  the session's token totals and their source as
  `{"entry": <total>, "handoff": <total>, "source": "<source>"}`.
  If the totals are unavailable, use `{"unknown": true, "cause": "<code>"}`.
  No counter value is ever required: that form with one listed cause is
  always admitted, so an unavailable measurement never blocks a handoff.
  [Unavailable measurements](../evidence/WO-301/decisions.md#wo-301-d040--product-07-again-says-an-unavailable-measurement-never-blocks-a-handoff "Core evidence")
  Write `cause` as a single JSON string. An array is invalid even if it
  holds one allowed code. [Cost validation](../evidence/WO-301/decisions.md#wo-301-d033--require-a-string-before-looking-up-a-cost-code "Core evidence")

  Use `hooks-fallback` when the hooks ran in fallback mode and left no
  session observation, `no-session` when the harness found no session for
  this role and order, or `harness-no-readback` when the harness lacks
  complete session counters. Utility request counters alone are partial.
  A new cause needs a code here and in `scripts/lib/receipt-cost.mjs`.
  The completion command refuses mixed forms, incomplete counters, a missing
  source or an invalid cause while the author can still correct the record.
  The document gate does not check receipt costs. Leave earlier reports intact.

  All eight system traps and Naive Interventionism remain decision lenses,
  with the NoOp comparison in the existing per-order decisions. Historical
  WO-126–WO-131 measurements remain immutable evidence of the retired system.

  The complete wrapped Cost paragraph is the promise, through its next field,
  paragraph or end of file. Only finite, nonnegative measured durations can
  establish a gate-time outcome; an observed zero remains valid. Estimates
  and limits in other sections are not inferred as Cost ceilings. The
  [WO-132 repair decisions](../evidence/WO-132/decisions.md#wo-132-d004)
  record the parser correction and its end-to-end regression.

  The cold-start ceilings in `docs/control/budgets.json` (installed
  `CLAUDE.md` plus the role skill, per role) have one route (operator
  direction, 2026-10-05, §Verification review and attack): a reviewed rule
  that breaches a ceiling stays whole, and its measured overrun is boarded
  as a follow-up for optimization with equivalent usefulness. No ceiling is
  raised, no acceptance is recorded, no needed rule is cut to fit, and no
  byte count is put to the operator. `npm run meta` reports the verdict. The
  2026-09-17 route (a 4 KB raise or a dated acceptance) is retired; the
  [WO-044 decision](../evidence/WO-044/decisions.md) (caps yield to needed
  rules) and the [2026-09-17 pass](../planning/passes/vision-into-use-2026-09-17.md)
  §10 record the acceptances made under it. WO-233, WO-234, WO-235 and
  WO-192 recorded dated acceptances after that direction, each citing the
  retired route as standing; they stay as records in `docs/control/budgets.json`,
  the meter reads a breach as an advisory and the latest acceptance as a
  role's effective ceiling (`scripts/lib/process-budget.mjs`), and no
  further acceptance is recorded: a breach is boarded as this paragraph
  says [WO-192-D095; the 2026-10-31 pass](../evidence/WO-192/decisions.md#wo-192-d095--board-what-the-second-review-round-left-for-planning).

  The meter reports two numbers for a role. The first is the installed bytes
  above, and the ceilings judge it alone. The second is the bytes of the
  role's fixed reads: the files and sections its skill's explicit `Read:`
  lines name outright, a selector that begins with `@` left out because it
  resolves by the order in hand, and a read the root states on a condition
  left out with it. `npm run meta` prints both for each root, so the planner's
  line shows its planning section and the sequence beside its skill. A role's
  text is changed by editing it and regenerating: `node scripts/harness.mjs
  check` refuses a committed root that differs from the emitted one, each
  shared rule is a record that names the roles it binds, and one case derives
  from the records which rules every emitted root holds once and which it
  does not hold. No test retypes a sentence of a root; an order that adds or
  edits a rule record changes that rule's row in the rule-by-role table it
  keeps with its evidence, with a reason for every role
  ([WO-276-D055](../evidence/WO-276/decisions.md#wo-276-d055--part-f-as-built-the-shared-rules-as-records-the-rule-by-role-table-the-refutations-steps-from-its-command-the-review-helpers-section-and-the-meters-second-number)).

  WO-054 raises the executor ceiling to 24,576 bytes and release-close to
  16,384 bytes for the shared advisory-boundary and Codex continuation rule
  (measured 20,849 and 12,437 bytes in both roots). The operator directed
  incrementing these now and reviewing efficiency later; see
  [WO-054-D006](../evidence/WO-054/decisions.md#wo-054-d006).

  During the live gate, the existing shell destination adapter retains
  activation's literal argument forms for `echo`, `printf`, `cat`, `pwd`,
  `true`, `false`, `ls`, `head` and `grep`, including combined flags, stdin
  `-`, and dash-prefixed data. These programs have no file-output or
  program-execution option; shell expansion and output redirections are
  screened separately. The added `tail`, `wc`, `ps`, `sed` and `git` programs
  have bounded flag vocabularies, including attached `tail -n5` / `-c5` counts.
  Literal pipelines retain every recognized write destination.
  In the destination adapter, Git reads require `git --no-pager status`, or
  `git --no-pager log` / `git --no-pager diff` with both `--no-ext-diff` and
  `--no-textconv`; explicit write-capable options remain refused. The sed form
  is only `sed -n Np` or `sed -n N,Mp` followed by literal paths. `find`,
  `node -e`, other sed scripts and unrecognized flags on the added programs
  remain opaque. WO-142 B3 pins activation parity and read/write fixture pairs.
  The older metadata exception separately admits exact forms including
  `git status --short` and `git diff --check`.

  Git admission is not proof of no filesystem or configured-program effect.
  The admitted prefix `git --no-pager --no-optional-locks -c core.fsmonitor=false`
  prevented the index refresh and fsmonitor invocation for `status` in the
  isolated Git 2.55.0 probe. It did not prevent `diff` from rewriting the index
  or invoking a configured clean filter, and admitted `log` can invoke
  `gpg.program` when `log.showSignature=true`. Log/diff still need the flags
  above. Closing these effects across both the metadata exception and the
  destination adapter is the explicit
  [Git-effects follow-up](../evidence/WO-142/decisions.md#wo-142-d012--retain-existing-git-admission-with-an-explicit-effects-follow-up);
  requiring the prefix alone would not discharge it.
  Ordinary literal redirections and chained writes identify their destinations,
  including the descriptor-style `>&file`, `1>&file` and `>>&file` forms that
  VER-002 found admitted; a descriptor number or `-` after `>&` names no file.
  Zsh's `>>&` is append redirection: its operand is a filename even when it
  is numeric or `-` (VER-003 F1). Redirect operands must start with an ASCII
  letter, digit, dot, underscore or slash, or be the literal dash filename.
  Shell-special prefixes such as `!` (zsh's clobber override) and `=` remain
  opaque and are refused during a live gate (VER-004 F1); the adapter does
  not pass their ambiguous spelling to the path classifier.
  A command word after an `&>` or `&>>` operand makes the invocation opaque,
  because supported shells can interpret it as another command; a redirect
  followed only by redirects keeps its literal destination. An unquoted zsh
  `=` word is an expansion when it begins a word, including after empty
  quotes, or follows `=` or `:`, with a following character. A lone `=` and
  a quoted or escaped `=` remain literal. Opaque forms are refused beside a
  live gate and delegated to host permissions elsewhere.
  Beside that adapter a live gate admits a fixed read-only list
  [WO-158, 2026-09-25](../evidence/WO-158/decisions.md), judged stage by stage across every pipeline and
  command list: `cat`, `head`, `tail`, `wc`, `ls`, `grep`, `sed -n` with a
  script whose every command prints (numeric, `$` or `/regex/` addresses),
  `git --no-pager diff|log|show|status|stash list`, and, at the worktree root only,
  `node scripts/harness.mjs writer --show|evidence --wait [--timeout seconds]`
  and `npm run resume --silent -- status`, `--silent` on either side of `resume`.
  A stage with a heredoc, an environment prefix or wrapper, an expansion or
  an unquoted glob character is not on the list. Four argument forms are
  (WO-168): a quoted word holding `<` or `>`; a revision suffix (`~`, `^`,
  `@{…}`) in a listed Git read's operand; an input redirect from a literal
  path; an output redirect to exactly `/dev/null`. Descriptor duplication
  such as `2>&1` opens no file and passes; `<>` is refused, and any other
  redirect is off the list and judged by that adapter. A listed reader piped into an unlisted or writing stage
  is refused (receipt 028's criterion 6 known issue). A Git read on the list
  carries `--no-pager` (or `-P`): a paged read runs the configured or
  default pager, an unlisted program, whenever its output is a terminal
  (VER-001 F4 ran a configured `core.pager` from an admitted `git log`), and
  `--no-pager` also sets `GIT_PAGER=cat` for the log a stash list delegates.
  It names no output file, no `%G` signature placeholder and no
  external-program option, and is admitted only while the repository configures no
  `core.fsmonitor`, `diff.external`, diff `command` or `textconv` driver,
  clean, smudge or process filter, `log.showSignature`, `gpg.program` or
  `gpg.<format>.program`, no `%G` pretty format and no `post-index-change`
  hook; a configured program returns the
  [WO-142-D012](../evidence/WO-142/decisions.md#wo-142-d012--retain-existing-git-admission-with-an-explicit-effects-follow-up)
  refusal. The index stat refresh a plain `git status` may take remains the
  recorded residual of that follow-up. The refusal text names the list; a
  program joins it only by a later order. The older metadata exception is
  unchanged.
  `for` loops, substitutions and other opaque commands retain their conservative
  gate refusal; use the host's read tools for those reads. This does not change
  writer reservations or the host's permissions. See
  [WO-132-D005](../evidence/WO-132/decisions.md#wo-132-d005),
  [WO-132-D006](../evidence/WO-132/decisions.md#wo-132-d006),
  [WO-132-D007](../evidence/WO-132/decisions.md#wo-132-d007) and
  [WO-132-D008](../evidence/WO-132/decisions.md#wo-132-d008).

- **Machinery stand-down.** The lifecycle exists to carry the rules so the
  operator's attention does not; when it costs more attention than it saves,
  it is the defect [machinery stand-down pass, 2026-09-15](../planning/passes/machinery-stand-down-2026-09-15.md). The operator's
  standard, recorded from the 2026-09-15 planning dispatch and implemented by
  [WO-132](../work-orders/WO-132-machinery-stand-down.md): a lifecycle
  transition records its report and never runs or requires a test gate; one
  product gate, `npm test`, runs once per order at final review, keyed by the
  code it tests so that reports, control events, projections and release text
  never invalidate it, and that row is the evidence the pull request, the tag
  and the close consume; release close is the post-merge publish of the tag
  and Release and runs no suite; attested harness, version, model and effort
  are logged as given and never refuse, and `ultra` means `xhigh` with
  subagents; DotLn has nine hook refusals (WO-135, WO-139, WO-144, WO-234,
  WO-251, WO-250 and WO-246): a `gh pr` or `gh issue` command naming no
  repository in a clone whose `origin` and `upstream` differ and whose gh default
  is unset, refused naming `-R <origin>`, or `-R <upstream>` alone where gh cannot
  address origin
  ([decision](../evidence/WO-246/decisions.md#wo-246-d006--the-refusal-reads-the-clone-and-the-command-as-written),
  [correction](../evidence/WO-246/decisions.md#wo-246-d024--correction-a-repository-is-its-host-its-owner-and-its-name)); a second writer in a
  worktree; a write during the live gate; a classified repository write
  outside `docs/` and root Markdown on a `planning/` branch; an observable
  worker use exceeding `docs/control/budgets.json` `subagentCap`
  (default 20, `null` disables) or the cap the operator's `accept-overrun`
  records for the dispatch (§Operator recovery controls), where a use is a launch, a re-task (a
  `SendMessage` or an `Agent` call resuming a known agent) or a worker a kit
  command launches (§Review helper and round reports); a test-runner gate
  (`npm test` in any form, `test-runner.mjs`, `target-gate.mjs`, `test:docs`,
  `test:full`, including inside the bounded wrapper) started by an agent the
  host names `dotln-worker` (or `dotln-worker-fable`, a type an earlier kit
  emitted that an instance holds until its next emit), refused with
  `DOTLN_WORKER_GATE_REFUSED` naming the bounded single-test form, while a
  lifecycle phase agent and the session itself keep their gates; and a known outside-project write destination
  without a containing root declared by its active role or equipped support
  and admitted through the compiled authority envelope; and a complete gate,
  bounded probe or worker launch past the dispatch bound without recorded
  contextual operator authorization; and desktop-control tools or the
  operator's own browser sessions (Claude in Chrome, the desktop app's
  browser pane) without the instance's `features.desktop-control` election.
  That election is off by default. `true`, `false` and `{ "on": boolean,
  "note": "the operator's reason" }` are accepted in `dotln.config.json`;
  an unknown feature id refuses by name in core and is named in one
  advisory and ignored in an exported instance. An election makes these tools
  admissible, but the operator must still explicitly request their use in
  the session. The permission hook reads the election at judgment time;
  `harness emit` writes the matching server, enable-tool and Skill deny
  rules into `.claude/settings.json`, and `harness check` detects stale
  settings. Re-emit after changing the election. Codex tool calls are
  unhooked and follow the same rule through the role text. The generated
  refusal count follows its list of classes
  ([WO-251 decision](../evidence/WO-251/decisions.md#wo-251-d001)). Each of
  the nine is a row of the table of stops and is answered at the level its
  root gives it: core refuses on each, as this list says, and an exported
  instance advises on those that guard the kit's own records, a host
  property or a bound until its owner sets them; desktop control alone
  keeps its own election and has no level
  (§Operator recovery controls;
  [decision](../evidence/WO-287/decisions.md#wo-287-d006--part-a-what-a-hook-answers-at-each-level-in-the-launchpad-and-in-a-target-worktree)).

  Verify a web surface through a browser the session launches or the
  project's browser tests. Follow product 03's perception hierarchy:
  structured state, then the DOM and accessibility tree through the
  Playwright MCP snapshot, then network and event data, then a screenshot
  read as an image. This does not require installing Playwright. A review
  worker probes with single tests under the bounded wrapper and starts no
  gate: the hook refuses one from a spawned `dotln-worker`, and the brief of
  a Codex worker or a helper-launched Claude print worker, which no hook
  sees, carries the rule
  ([WO-250 decision](../evidence/WO-250/decisions.md#wo-250-d004--a-review-workers-gate-is-refused-by-the-agent-type-the-host-names-on-its-call);
  [the 2026-11-01 pass](../planning/passes/fork-blocks-close-residue-reviews-criteria-desktop-opt-in-2026-11-01.md),
  the operator's items 6.b and 10 of that day). Root kinds are system
  temporary, DotLn session scratch, the host-printed scratchpad, main's ignored
  intake, an operator-named absolute root, the order's recorded worktrees and
  the registered target worktree; the manifest names declaration and
  authority-grant sources. The six default roles that write share the temporary,
  session-scratch, host-scratchpad and order-worktree grants; the router writes
  nothing and holds none.
  The executor additionally declares the target-worktree grant, resolved from
  its current order's unique local registration and physical launchpad binding
  while the order is active or repairing.
  `os.tmpdir()` identifies the temporary root; scratch is
  `<system-temp>/dotln/<session-key>/scratch`. Claude role dispatch prints the
  concrete path; Codex uses `node scripts/harness.mjs scratch`. Each, and a
  Codex session begin, creates the directory (mode 0700) first, so a printed
  path exists; a failure is one advisory. Use that scratch
  path: native scratch and `/tmp` need a separate grant when outside system-temp.
  Literal redirects to the `/dev/null` character device discard output; other
  device mutations still need grants. Symlinks and removals use physical
  destinations; a scratch or host-scratchpad root that is itself a link, or
  not the session user's directory, grants nothing.
  The outside-write judgment holds from any working directory
  and resolves relative destinations there; the four older refusals are judged
  only at the worktree root and journal their stand-down elsewhere. A literal
  redirect is judged on any program (`npm run meta 2>../.x` refuses); a
  destination spelled with an expansion such as `$PWD`, the recorded incident's
  own spelling, a relative redirect after an unrecognized earlier program, and
  whatever a program writes by itself stay unobserved under host permissions,
  which is most shell calls; a
  guard failure advises once and preserves the other refusals. In-project
  writes do not consult this grant. `operator override:` remains recovery.
  Order-named roots do not automatically become grants. Workflow admission needs a remaining unit;
  the workflow call consumes none, and attributable children count at their
  first tool call. A re-task and each worker a kit command launches count
  one use each, charged once per tool call; a counter written before uses
  were counted keeps its counts. Missing/unreadable counters admit with a
  cause-specific advisory. Stop and `harness usage` report observed uses by
  kind and host, the cap and the unknown remainder; unresolved direct/child
  overlap is labeled a minimum. Plan the
  whole fan-out against the root's remaining budget before the first spawn,
  state it in the response, and batch review/refutation over item groups:
  one agent judges several items, never one agent per item per pass. A Codex
  lifecycle dispatch reserves the writer and refuses a foreign holder; its
  other duties, grants and advisory cap remain role text, without tool-call
  or outside-write hook enforcement; other judgments delegate to host permissions; the default gate holds the suites that
  protect product and lifecycle behavior, each naming what it protects, and
  the machinery's own suites run on demand; the planning refuter judges goal
  alignment, system traps, constraint removal and antifragility, and a
  constructible counterexample is a known issue, never a hold. A complaint
  or direction the operator states in a capture is a decision and is
  recorded as one. A mechanism is added only with the removal it pays for,
  reconciled at closeout against the observed rows. WO-132 implements this contract; `operator override:` remains available for
  authorized recovery. The diagnosis of how four passes compounded the
  problem is [the planning document](../planning/passes/machinery-stand-down-2026-09-15.md).
  WO-142 separates advisory identities within each session. Runtime messages
  share a key only within their own cause (`pins-differ`, `snapshot-missing`,
  or `runtime-unavailable`); subagent-budget messages share one key per cause
  (`missing`, `unreadable`, `overlap`, or `unavailable`). Other messages beginning
  `DotLn advisory:`, including command classification, use a
  digest of the message across hook kinds, so repeating the same advisory is quiet while a
  distinct advisory can appear. Typed `observer-input` errors, such as an
  outside-worktree read observation, do not consume `runtime-unavailable`.
  The atomic marker stays in ignored harness state and records session
  ownership for pruning. Every invocation retains its journal row;
  PostToolUse observers emit no advisory; after a shell command the read
  observer may hand the agent what the shell said about it, as context only
  [WO-172-D037, 2026-09-29](../evidence/WO-172/decisions.md#wo-172-d037--the-observer-answers-and-counts-what-the-shell-says-about-a-command). If marker storage is unavailable,
  the message remains visible. SessionStart reuses the session handler to compare
  built bytes and the pinned snapshot, without dispatching work. `resume` and
  `plan start` diagnose runtime drift without building. Release close and worktree
  finish rebuild after their fast-forward when pins differ, preserving publication
  preflight ordering and the worktree on build failure. All roles retain supplied
  model and effort with source `operator-attested` when effective readback is
  unavailable; only an unsupplied value is `unknown`. Authorized product-document
  edits are followed by `npm run publication:check`. See
  [WO-133 decisions](../evidence/WO-133/decisions.md).
- **Codex continuity after compaction.** The Codex contributor bundle uses
  `PostCompact` to record the turn and `SessionStart` with `source: compact`
  to restore its saved unfinished work order, with the operator's messages
  since its dispatch (§Model-specific notes), as developer context
  [WO-054 scope expansion, 2026-09-18](../evidence/WO-054/decisions.md). An old side question does not replace that task.
  A synchronous `Stop` hook can request one continuation for the compacted turn
  when the same root session still owns the writer and its recorded completion
  event remains outstanding. It does not dispatch or start another worker, and
  the only ownership it moves is this session's own: a turn that stops without
  a continuation releases this session's reservation, once its prompt hook
  has been observed, and the next prompt of a dispatch whose completion event
  is outstanding reserves it again, naming a foreign holder in that prompt's
  context instead of refusing it
  ([WO-254](../evidence/WO-254/decisions.md#wo-254-d007--a-stopped-dispatch-lets-go-the-release-closes-command-and-a-stopped-codex-turn)).
  Duplicate/already-continued stops cannot loop. Explicit
  recovery controls remain decisive; native interruption remains with the host,
  and missing state leaves native stopping available. The adapter does not parse
  conversational stop/resume language or maintain an extra pause protocol. The
  operator's repair clarification names the actual failure: automatic compaction,
  an answer to an old message, then idle. Recovery uses the unfinished task state
  regardless of that reply. This operator-authorized continuation is a narrow exception
  to advisory completion judgments and adds no tool/write refusal. A native
  Codex CLI 0.155.0 probe demonstrated context delivery and continuation without
  an external wake-up; desktop activation is not established. Native hook trust
  is required, and the checked CLI loads linked-worktree definitions from the
  root checkout. See [behavior, proof and activation](../evidence/WO-054/codex-continuation.md)
  and [D005](../evidence/WO-054/decisions.md#wo-054-d005). The original native
  probes did not exercise interruption; no native interruption proof is claimed.
- **Write once, run once (WO-132).** Handoffs stand on the passing complete row, or on the structural phase and
  the declared Preflight suites, and on the document row recorded for the
  working tree as it stands, all at the current identity. `npm run sync`
  refreshes stale publication and bookkeeping artifacts before those checks;
  a selection compiles a stale runtime itself.
  The reviewer stages intended new source files, integrates main, formats and
  reuses the passing complete review row at the integrated code identity
  when one exists; only when none exists it starts `npm test -- --review`
  once in the background after the last source edit. The completion consumes
  the newest complete row at that identity, whichever role recorded it. The runner records `npm test` by tracked and non-ignored untracked code paths
  and bytes, independent of staging. Symbolic source aliases refuse the key
  rather than silently omitting their target bytes. The identity excludes `docs/` except
  `docs/control/outward-vocabulary.json` and `docs/control/document-forms.json`,
  `.claude/`, `.agents/`, root Markdown
  and the paths Git marks
  `dotln-generated` or `dotln-documentation`; the package READMEs no suite
  reads carry the documentation mark in `.gitattributes`, while a README or
  Markdown file a test reads as an input stays unmarked and counts (WO-115).
  Product tasks reject observed Node content reads of excluded tracked
  inputs and listings of the directories below the root that hold them, and
  observed reads, metadata probes, listings, watches, copies and links of
  the active order’s record directories, including untracked records and a
  recursive walk from the repository root or an ancestor. Copy sources of
  excluded tracked inputs, shell commands, native tools and Node children or
  workers started without the inherited options are not judged:
  `license-fixtures`, `worktree` and `release` copy `docs/LEGAL.md`, and
  `release` copies `docs/releases/tag-manifest.template.json` and
  `docs/control/budgets.json`, so a reused row does not answer for those
  bytes (FUP-b28b870422a74166). Only tracked excluded inputs are inventoried;
  untracked ones remain unguarded until staged. Record roots guard prospective
  paths. License
  surfaces, resume, resident binding, local runner qualification and the
  artifact corpus run in the document gate with the `[document]` package
  cases, including kernel. Outward descriptions, lint and target publication
  retain product coverage with their vocabulary included in the identity.
  The exact tested tree remains beside that key. New source bytes
  require a new final product gate; report/control/index/release-text and
  marked-documentation edits do not. A passing final review recorded while no
  gate row matched the identity carries no product gate; `resume correct
  --set productGate=<evidenceRef>` binds one, once, from a passing gate whose
  identity is the one the pass recorded in its checkpoint and still the
  working tree's, and `worktree publish` and `release close` read the bound
  row from the committed correction. A subject changed after the pass takes
  a fresh final review (`activate` is legal from `closed`). Feedback on a merged pull request after the pass has three routes: board it as a follow-up and merge; push a documentation-only correction to the branch, which leaves code identity unchanged; or a second cycle by `activate` from `closed`. A second `worktree publish` on a branch whose pull request is open pushes and then fails at creation with nothing recorded (observed 2026-10-16; FUP-1241a4d027a07dce carries the repair). The executor and
  each repair run the structural phase and the order's Preflight suites
  before handoff, the verifier consumes those rows and probes with `--only`,
  and the complete gate runs once at final review (§Preflight before the
  full gate).
  WO-133 keeps the host and both profiles' skeleton version in
  `packages/skeleton/src/version.ts`, outside machinery source declarations but
  inside runtime pins. Review selection uses the existing evidence content
  projection for compiler/package version literals, so version-only bumps select
  no machinery suite; a host behavior edit still selects its declared suites.
  Lifecycle transitions run the inline whitespace check and validate the
  phase's `PhaseResult` record without read or usage prerequisites. The
  executor completions read the handoff record,
  `docs/evidence/WO-NNN/handoff-<n>.json`, at the path the briefing prints:
  `n` counts the order's handoffs, so the implementation's, each repair's
  and each reopened handoff's record has a path of its own. Its `criteria`
  judges each declared criterion once in a judgment record's form
  (§Verification review and attack), its `selfReview` holds the review
  ladder's counts, and its `report` may name a Markdown handoff written for
  people [WO-173, 2026-09-28](../evidence/WO-173/decisions.md): a criterion
  recorded met that names `npm run test:docs` consumes the latest passing
  document row for the exact candidate tree; one that names `npm test` or
  `npm test -- --review` consumes the structural and declared Preflight rows
  at the current code identity, or a complete row covering the review selection,
  plus the document row for the exact candidate tree when documents changed
  (§Preflight before the full gate); one recorded unmet always records and is
  shown at the next dispatch. `npm
  test` runs only the selected tasks whose latest recorded run at that
  identity is not a pass, and records a complete row in which each carried
  result names the row that executed it. A later failed or timed-out run of
  a task, in a gate or in a failed single-suite, machinery or partial run,
  and a later failed gate are never masked by an older pass; a carried
  result is never itself evidence. A stop or signal after a task completed
  records the completed tasks as a stopped row, which supplies no pass; a
  stop before any completion and errors in final identity, deadline parsing
  or index locking leave no row and displace nothing. Both lookups choose worktree executions first, across
  checks. A complete row stands while each task it names has, as its latest
  run at the identity, that row's own result or a later one that a selection
  accepted: a pass, a failure whose stop advised, or a task whose stop was
  off. An advised or off result keeps its row
  standing for the completion that consumes it and is never carried into a
  later selection, which runs the task again
  ([decision](../evidence/WO-287/decisions.md#wo-287-d061--repair-of-f1-a-selection-that-succeeded-with-advised-or-off-tasks-stands-for-the-completion-that-consumes-it-and-a-later-selection-still-runs-those-tasks-again));
  integrity failures displace their executed tasks. Identity errors (including symbolic aliases) and unreadable consulted
  main indexes retain the storage-unavailable contract: `Gate index unavailable`
  names the error, leaving an actor-stated unproved claim with no product gate.
  Passing tasks may compose after an unchanged-code failure; partial results
  never reuse. A carried build beside a running task requires its ignored
  output's digest to match disk; otherwise it runs first. Changed output at
  gate end fails the row. With no task to run,
  nothing builds. With no local
  row at the identity, a worktree reads main’s index through the common Git
  worktree registration, without writing to main; a pass it carried from
  main is checked against main’s latest execution at each later lookup;
  unresolvable main leaves the worktree’s own rows.

  `--again` runs every selected task fresh; review selections may reuse
  eligible passing tasks. On a plain selection at an identity whose passing
  complete row covers it, and on a review selection at one that holds the
  review row a completion consumes (every named suite ran and passed in
  it), `--again` needs `--reason <why>`: without one the runner prints that
  row and what running again costs, runs nothing, not a build either, and
  exits 0, and with one the row keeps the reason. A plain row never answers
  a review selection.

  Reuse compares
  code identity and the time limits in force, and never the Node that ran a
  task, so a run that judges one supported line passes `--again` with its
  reason and shows no reused task on its row. A row recorded under other
  time limits supplies no reused task and answers no forced selection
  ([decision](../evidence/WO-284/decisions.md#wo-284-d032--a-pass-recorded-under-other-time-limits-is-neither-carried-nor-standing)).

  A suite the selection reuses whole is named in the schedule line as
  reused at the code identity, never as changed or as scheduled first: it
  does not run, and whatever changed in its sources since the last gate row
  lies outside that identity.

  Review selection diffs against the
  merge base, retaining the worktree’s changes when a sibling advances main.
  During a product gate, roles may write only the active order’s evidence,
  verification and final-review directories at the default document roots;
  relocated record roots retain the full refusal until the identity and read
  boundary support them together. Observed content, presence and descriptor
  metadata reads fail product tasks, including physical aliases and prospective
  report paths. Every other gate input and the success record stay protected.
  Document and mixed review gates retain the full write refusal.
- **Host-confinement preflight.** `scripts/lib/host-confinement.mjs` detects
  a host restriction; it creates no sandbox [WO-140, 2026-09-19; renamed by
  WO-161, 2026-09-25](../evidence/WO-140/decisions.md). The operator's three CLI sessions currently run
  without a host sandbox; the detector reports `inForce: false` here. A suite
  declares
  `needs: outside-sandbox` only when an environmental cause means it cannot
  pass inside a harness sandbox; a failure inside one is never by itself a
  reason to declare. `skeleton` carries the declaration: its native script
  cases nest `sandbox-exec`, which an outer Seatbelt sandbox refuses, in every
  receipt that ran the gate inside one. `portfolio` carries it too (WO-100,
  2026-09-22): its WO-119 discovery checks and WO-054 witness launch
  `sandbox-exec`, and inside an outer Seatbelt profile both end-to-end tests
  stop at the refused discovery launch. `release` does not: WO-121's F1 was a
  defect, and its one temporary-root failure inside the sandbox passed inside
  in every other receipt. A recognized marker (`CLAUDECODE`, or Codex's
  `CODEX_SANDBOX`) names the harness and establishes nothing alone, because a
  run with the sandbox disabled inherits it; one exclusive create in the path
  that sandbox protects (`.claude/hooks`, or the resolved Git directory)
  decides. Every marker present is probed, because one harness can inherit
  another's. Only `EPERM`, `EACCES` or `EROFS` on that create reads as a
  sandbox; a created probe file is removed, and a removal the host refuses is
  reported on the row, never thrown. When the write is denied and the
  selection needs the outside, `npm test` refuses before the build and every
  suite, names the suites and prints the command that runs the same selection
  outside. No marker, a missing probe directory, a permitted write or a probe
  that fails fails open and the gate runs as before; only a selection that
  needs the outside pays for the probe. `npm test -- --confined-partial` runs
  the remaining suites. Its recorded identity stays
  `npm test -- --inside-sandbox`, with `partial` and `excludedSuites`, never
  `npm test`; the declaration `needs: outside-sandbox` and diagnostic field
  `sandbox` also retain their historical names for existing records.
  `findGateCheck`, the lifecycle transitions, pull-request
  publication and release close reject that row, and reject exclusions under
  any identity. Run the product gate with `npm test`; if the runner reports
  confinement, use the printed outside command under the host's permission
  settings and existing authority. A resident-launched verification unable to
  run the full selection uses `--confined-partial` and reports its exclusions.
  A partial result is never product-gate evidence. See the
  [WO-140 decisions](../evidence/WO-140/decisions.md).
  The runner's host-confinement fixture disables Git's automatic maintenance
  before its first commit (WO-157, from WO-063 D005): Git 2.55 estimates loose
  objects from `objects/17` alone, so two loose objects there made a fixture
  commit start a detached geometric repack still writing `.git/objects/pack`
  when the teardown removed the tree (`ENOTEMPTY`). Each gate tags the
  `dotln-host-confinement-*` roots its suites create and fails, naming them, when
  one survives its suites; another run's roots and untagged roots are never
  judged, and the check removes nothing.
  Live gates still protect source, installed inputs and the success record
  from concurrent writes. One registered writer owns the worktree. Other hook
  judgments advise and delegate to host permissions. `node scripts/harness.mjs
  evidence --stop` ends the session's own gate at its next boundary and records
  no passing check. Children retain owned process-group cancellation, finite
  deadlines and peer observations. `harness evidence` remains a convenience
  for product and diff checks; `--fail` records only the diff check. It refuses
  a Node outside the range and is not a lifecycle prerequisite. Read authored outputs and validate generated
  outputs using their existing commands, without a new receipt ritual.

- **Time limits (WO-284).** Every time limit that can end or fail a gate
  run or a bounded probe is a row of one build-free table,
  `packages/skeleton/src/time-limits.mjs`: a key, the kit's figure, what it
  bounds and what passing it does. A limit stays a limit: none adapts to
  the host, and none outside the gate path is in the table.
  - **Who reads it.** The runner's suite rows, the generated checks, the
    license check's dry runs, the evidence and probe wrappers, the index
    check's child and the host's monitor, guard, helper-compile and
    record-lock bounds read their figures there and keep none of their
    own. A core-only case reads each file on that path and fails on a
    figure written back ([decision](../evidence/WO-284/decisions.md#wo-284-d005--what-the-gate-path-is-for-criterion-4-and-the-limits-in-its-files-that-are-not-on-it)).
  - **Who sets it.** A root's owner changes the figures in
    `time-limits.json` in the control root: `set` on a key (a figure in
    milliseconds, `null` for that limit off, or `"kit"`), `scale` for all
    of them and `enforce: false` for none. `npm run limits` lists every
    key with the figure that applies and its source, and
    `npm run limits -- --write` writes the file with every key, each
    entry as its owner left it, and refuses a file it cannot read as its
    own.
  - **What an unusable value does.** A value the resolver cannot use is
    one advisory and the kit's figure applies. Reading a limit prints
    nothing: the runner, the probe wrapper and the sync print a root's
    advisories once where they begin.
    The pauses after a stop are rows too, and stay on
    ([decision](../evidence/WO-284/decisions.md#wo-284-d004--how-a-roots-file-changes-the-figures-null-is-a-limit-turned-off-the-pauses-after-a-stop-stay-on-and-never-shrink-and-one-unusable-value-is-one-advisory-for-a-whole-command)).
  - **What a miss says.** A step that is ended for time names its key, the
    figure, the file and the listing command. A structural task ended that
    way is reported as time, not as a failed check.
  - **What a change does.** A gate row records the limits it ran under, as
    one digest of every figure that applies (none where each is the kit's)
    and whether they changed before it ended. A pass is reused, and a
    complete row stands for the runner's answer to a forced selection, the
    closeout, a completion's claim and the evidence command, only where
    those are the limits in force; a later run under any limits still
    displaces an older pass ([decision](../evidence/WO-284/decisions.md#wo-284-d032--a-pass-recorded-under-other-time-limits-is-neither-carried-nor-standing)).
  - **What changes nothing.** A change to the file that changes no figure
    leaves every pass reused and standing. The closeout still counts the
    file among the records the gates read, as it counts the budgets, so a
    target order that changes it in any way owes the launchpad's complete
    run unless a row stands.
  - **How much room.** A step an instance's gate runs has at least ten
    times its slowest passing time in core's gate record, a suite row at
    least five minutes, and a row only core's complete run uses at least
    three times ([decision](../evidence/WO-284/decisions.md#wo-284-d003--the-tables-keys-and-the-kits-figures-each-with-the-times-it-rests-on)). Core's export fixture checks that
    room: it runs an exported instance's three selections at a third of
    every figure and judges each task's own result
    ([decision](../evidence/WO-284/decisions.md#wo-284-d014--core-checks-the-starters-room-by-running-an-exported-instances-three-selections-at-a-third-of-every-figure-with-one-arm-that-shows-the-check-failing)).
    Three rows also bound a step inside a hook or a dispatch whose own
    bound is fixed (a gate owner's start read, the temporary directory read
    and the guard's start), so they keep the figures they had
    ([decision](../evidence/WO-284/decisions.md#wo-284-d017--paired-review-round-1-27-distinct-findings-from-the-four-reports-each-with-who-found-it-its-class-and-what-becomes-of-it)).
- **Build publication.** Compile into staging with the existing Node
  toolchain, replace each complete output file atomically, and finish the
  build barrier before dependent application commands run [operator decision,
  2026-09-09](../lineage/idea-ledger.md).
  Ordinary `dist` can contain both generations during publication. Installed
  hooks use an immutable pinned runtime snapshot, published as a complete new
  directory, and remain callable while `dist` changes. Python is not a build
  prerequisite. The operator chose this boundary during `resume: fix` and
  requested retained comparison data for reconsideration if whole-directory
  exchange becomes necessary or Python is already a dependency. See
  [WO-126-D007](../evidence/WO-126/decisions.md#wo-126-d007) and the paired
  [publication measurements](../evidence/WO-126/build-comparison.json).
  Generated hooks consume piped JSON asynchronously, including UTF-8 characters
  split across chunks. WO-127's metadata trace located a stalled synchronous
  stdin read before hook evaluation. The repair retains fail-closed parsing,
  pinned-runtime validation and generated-process integration coverage
  ([WO-127-D006](../evidence/WO-127/decisions.md#wo-127-d006)).
- **Gate execution and reuse (WO-132).** `npm test -- --list` prints each
  product/lifecycle suite and the operator-visible behavior it protects.
  `npm test -- --list --review` includes every available machinery declaration
  for Preflight discovery. Add `--selected` to list only the suites that would
  actually execute; handoff and final-review claim checks use that view so an
  unselected machinery suite cannot invalidate a passing review. The modifier
  requires `--list` and never starts a gate.
  Suites run fresh in the working tree, one task per suite except independent
  release cases, which share a prepared synthetic template and run in multiple
  lanes. Replica copies, declared-input keys, shared success cache, kernel-denial
  probes and their machinery-only tests are removed. `npm run test:machinery`
  runs the machinery suites on demand; the reviewer's `npm test -- --review`
  includes them only when their own declared sources changed since the base.
  A runner fixture checks direct entry imports and literal script paths against
  those sources or reasoned exclusions; transitive and computed paths stay
  outside the check (WO-174).
  Document-sensitive live checks remain in `npm run test:docs`.
  An exported instance consumes that tested platform: its ordinary plain and
  review selections run the six structural tasks, whose `generated` check
  covers the active installed bundle, and `kit-verify` fresh, checking
  carried compiled files. Its document selection
  runs current coordination checks without platform fixtures. An upstream
  update or missing comparison ref never expands these consumer defaults.
  Runner selection and evidence use one package-source predicate. Runtime
  identity binds declared regular workspaces, package metadata and their compiled
  `dist` or build-free `src`, with execute permission represented as a boolean.
  Inventory, snapshot copy, snapshot checking and input digests omit dot-prefixed
  runtime entries and `.tsbuildinfo`; other ignored runtime files still count.
  Ordinary files directly under `packages/` are not workspaces; malformed
  declared inputs refuse by relative path. Hidden runtime payloads would require
  reopening this selection rule. Generated harness surfaces retain their own
  complete input inventory.
  Sibling implementation claims use the registered target gate at that
  sibling's bytes; a starter runtime pass cannot satisfy them. Carried
  platform fixtures remain explicit `--only` or `--machinery` diagnostics,
  with order-specific evidence required for intentional machinery changes.
  The scheduler retains load-derived deadlines, peer observations, host-derived
  lane capacity and bounded live progress. Harness fixtures, process-debt and
  worktree-integration keep an exclusive reservation with up to two measured
  light peers. The older WO-128 D010 comparison (462 seconds exclusive versus
  666 shared) remains historical evidence for retaining their reservation. Skeleton remains shared: WO-115's
  [same-source comparison](../evidence/WO-115/scheduling-comparison.json) passed
  all 28 suites in 312.441 seconds shared and 430.952 seconds exclusive, with
  only its isolation declaration changed. Isolation shortened skeleton itself
  from 309.511 to 286.508 seconds but added 118.511 seconds to the complete
  gate. Shared skeleton has priority 80, reserves one host lane and uses
  twice the scheduler concurrency as its deadline load factor; exclusive
  skeleton without overlap would take priority 200 before shared suites,
  reserve every scheduler lane and use factor 2. Each lock-matrix
  cell now has its own 120 s deadline (WO-173). This single ordered pair
  supports retaining shared scheduling; it does not establish the historical
  timeout cause or reliability under all host loads. Future scheduling changes
  require a same-source comparison. WO-132's acceptance target was three consecutive
  fresh product gates below 360 seconds on the operator's host; its evidence
  records 254.908, 250.500 and 246.160 seconds. That historical product
  selection is not the later complete-review selection. No product test is deleted; product-test removal still goes
  through the mutation corpus. The immutable WO-129–WO-131 records describe
  the former implementation, not current reuse behavior.

- **Return shape.** End with a compact result: what changed, evidence pointers,
  deviations from the work order, open questions. Terse; no narration theater,
  no apology theater.

### Preflight before the full gate

The shared worker launcher, after a Codex worker returns, and a lifecycle
dispatch from another host may close Codex's abandoned background server.
Cleanup recognizes the daemon's command and its server and helper children
within the same installed release; the daemon must have parent 1. A live
Codex command, an unrecognized command in that installation, or an
unrecognized parent chain prevents cleanup. Sharing the server's executable
does not make an interactive or `exec` session a cleanup target. Temporary
repositories, gates and Codex-hosted sessions never perform this cleanup.
These checks use a process-table snapshot; no live interruption or recovery
guarantee is inferred from the synthetic signal-recording tests
([decision](../evidence/WO-276/decisions.md#wo-276-d148--recognize-background-roles-before-cleanup)).

The shared temporary-root helper marks every fixture with its class, process
lifetime, repository, gate/suite or session identity, creation time and retention.
As each suite ends, the runner removes the roots that suite registered under
the gate when it passed, and records the count on the suite's row; a failed or
stopped suite's roots are stamped `failed` and keep their 24-hour diagnosis
window from that moment, so a gate stopped later leaves only the roots of the
suites still running or failed. Inside a gate, a fixture's own teardown waits
for its suite's outcome, not the gate's; a command's own scratch, such as the
license check's npm dry-run snapshot, is removed as the command returns. After
recording a terminal cleanup row, the gate's end finishes whatever a suite
left, reports every root removed during the gate, and publishes passing gate
evidence only after cleanup succeeds; the census includes every root carrying
the gate identity. Nested suites keep
the owning gate's repository and suite even when the
nested command runs in a copied repository. A gate id alone does not defer
explicit creator teardown to an unobserved ledger. Standalone captures
and scratch share their suite's retention, with live workers and null policies
still protected; reusable caches and independent coordination retain their own
protocols and receive explicit retention reasons. Repeated completion never
moves an already recorded end later.
A readable process table proves an absent PID dead even when its birth was
unavailable at creation; a present PID without a recorded birth stays unknown.
A retained nested owner protects its ancestor. Runtime directories created
inside a gate fixture share its recorded lifetime; independent owners and
explicit null retention still protect their material. Nested instance gates
keep their own task metrics and inherit the containing fixture's lifetime.
An inner pass cannot end that lifetime while the containing gate is live.
Within the same gate, a child's explicitly assigned suite keeps its own
outcome at completion and later prune; a passed parent cannot shorten a failed
child's diagnosis window.
Ownership markers describe one physical directory: fixture copies exclude
them, and fixture seeds keep them out of Git, clones and archives. A root is
the token in its marker and its inode, and the prune refuses a root whose
owner keeps a ledger that does not register that token at that path. A device
number assigned at mount can change across a reboot; when the inode matches
and the owner's ledger registers that token at that path, the transition is
ledgered as `device-renumbered` with both numbers and the marker re-stamped
with the current number, so the root is judged by its class and window. Where
the owner repository no longer exists, as after a close removed its checkout,
no ledger remains to hold the root, and its second proof is its marker: the
marker inside the directory carrying the record's token, with the record's
inode, re-stamps the device, so `harness prune --apply` removes such a root
after its window instead of refusing it at every read
([decision](../evidence/WO-252/decisions.md#wo-252-d008)). A
different inode, a token the ledger does not register there, or a record naming
a repository that holds no such registration is still refused, and nothing is
deleted. A removal deletes only the directory it verified: one rename moves
the root aside within its parent, and only a moved directory carrying the
record's inode and token is deleted. A replacement goes back to its path while
that is free, and a parent that refuses the rename refuses before anything
inside is deleted. Nothing inside a root is deleted until it is verified, and
nothing is changed before then but the owner access an apply grants in order
to look inside it, which its judgment puts back when it keeps the root: owned
roots nested in it go with it, and the owner record is deleted last. A
root that a stopped removal left aside as
`dotln-removing-<token>` is listed there and finished by the next prune
([decision](../evidence/WO-237/decisions.md#wo-237-d004--a-root-is-its-token-and-its-inode)).
A root found inside its parent's aside is bound through the parent's
registration, also at its own aside there, and its removal is recorded under
its own registration, which ends with it; a ledger segment waits while its
root may sit in an aside, its own wherever the removal recorded it or an
absent ancestor's, whichever repository's ledger recorded that move; and the
empty directory a stop between deleting the owner record and the directory
leaves under the token's aside name is removed with `rmdir`, which refuses
anything that appears in it since, while an unmarked aside that still holds
something keeps it ([decision](../evidence/WO-252/decisions.md#wo-252-d008)).
An invalid nested marker retains its tree and fails cleanup rather than
qualifying a passing row. Application scratch keeps
its explicit operation cleanup; the containing fixture provides fallback cleanup
for leftovers. Root-token ledger segments are
retired independently after their gate metrics are durable, so cleanup does
not replay the lifetime history or rewrite another worker's active segment.
The final row carries `filesCreated`,
`filesDeleted`, `bytesWritten` and the helper's inventory method: sparse holes are excluded by the allocated-byte cap; overwrites, physical I/O
and removals outside the helper are unobserved. The host task samples file-event
daemon memory; macOS rows include that reading and before/after
`fseventsd` resident bytes, or an explicit unavailable reason; they do not assign
causation to a gate. `.metadata_never_index` marks the system-temp `dotln` root
and `.runtime/` on macOS. A measured reproducible daemon-growth comparison is
required before changing the gate's temp layout.

Launchpad cases reuse an export/dependency cache under each worktree's own
`.runtime/fixtures/launchpad/<manifest-and-lock-hash>/`; case records and
workspace links remain private. The lockfile acceptance case still runs one
fresh offline `npm ci`. A cold cache adds one installation; a warm run adds none.
A changed hash makes the old cache eligible only after ownership checks.
`docs/control/budgets.json` and the kit template seed retention hours: passed
fixtures 0, failed fixtures 24, orphan session scratch 24, worker captures 1,
legacy backfill 48, warm fixtures 0 after stale, coordination indefinite,
closed orders' journals (`closed-journal`) 720.
Each key admits `null` to preserve independently owned roots in that class.
A runtime ignores a key its kit does not define, as a pinned hook snapshot
meets after its worktree integrates a newer budgets file; the gate's budget
validation still refuses it.
When an orphan's actual end was not observed, apply records the first proven
dead-owner observation and starts its full window then; preview writes nothing,
except that reading a root whose volume a reboot renumbered re-stamps that
root's own owner record and ledger.
Session completion explicitly tears down only its own scratch and dead captures
after writer release and observed background work. An ordinary Claude Stop is
a turn end: a live or unknown host keeps its scratch until the dispatch's
completion event is recorded. Codex lifecycle completion supplies that same
positive boundary. Orphan retention handles abandoned sessions.
Saved rejection diagnostics and pending entropy subjects are promoted out of
temporary ownership. Their existing retention or filing/discard protocol owns
them across sessions; session cleanup cannot remove them.

Every selection begins with its root's structural tasks, in order. An
instance runs six: `format`, `configuration`, `registrations`,
`declarations`, `generated` and `host`. Its `configuration` task loads the
instance's own configuration, with its document roots, registrations and
feature elections, and names what the loader refuses. Core runs
`configuration-root` in that place, the kit's tests of the loader, which an
instance runs only by name since its kit verification already compares
their bytes ([decision](../evidence/WO-284/decisions.md#wo-284-d008--an-instances-configuration-row-loads-its-own-configuration-and-the-other-roots-structural-row-runs-only-by-name)).
No selection of an instance includes it, the machinery selection among
them; the review listing's inventory still names it there, as a suite
available by that name.

Core also runs a seventh, `git-surface`,
between `generated` and `host`,
which an exported kit does not carry: it fails on a Git form its static
reading finds in the kit's scripts and tests that
`scripts/lib/git-surface.json` has not recorded as confirmed against the
declared Git floor. The shell reading keeps separate commands around literal
quoted assignments visible, including values with dollar signs, and records a
long option's written name before
`=` without interpreting its value; the header of `scripts/lib/git-surface.mjs`
states what that reading leaves out
([WO-260-D011](../evidence/WO-260/decisions.md#wo-260-d011--the-recorded-git-surface-and-its-core-only-check),
[WO-260-D029](../evidence/WO-260/decisions.md#wo-260-d029--the-repairs-round-1-eleven-findings-judged-before-any-was-fixed),
[WO-260-D033](../evidence/WO-260/decisions.md#wo-260-d033--a-quoted-literal-assignment-ends-at-a-shell-separator),
[WO-260-D034](../evidence/WO-260/decisions.md#wo-260-d034--round-one-admits-one-literal-dollar-finding-and-keeps-the-option-name),
[WO-260-D035](../evidence/WO-260/decisions.md#wo-260-d035--round-two-keeps-dollar-bearing-assignment-values-together)).
They finish before a build or selected suite starts. A Node outside the root
`engines.node` range or a Git below `engines.git` puts `host` first, and
neither another task nor the stale-runtime build below then runs, because
such a runtime fails on whatever it meets first and only `host` names the
cause. Declarations
check machinery inputs and declared copied-fixture closures.
The temporary-root declaration check follows runtime imports and executable
path literals into corpus and evidence fixtures, so their directory does not
hide a raw temporary-root factory.
Generated checks retain their own short deadlines and name all stale artifacts in the
row; `npm run sync` regenerates them in dependency order and changes nothing
on a second current run. Only a recognized stale report authorizes a writer;
crashes, timeouts, unreadable inputs and unrelated failures refuse regeneration.
Sibling pages and tag observations, and a missing work-order tag snapshot,
are regenerated through their declared index writers.
A selection first compiles a stale runtime with
the build, whose output lies outside the code identity, so an ordinary
package edit reaches the suites; a stale installed harness is reported and
never installed by a gate, since live hooks change only through the explicit
`npm run sync` step. A focused product selection judges only those two
generated artifacts, publication and bookkeeping being inputs of the
complete and document selections, and its structural row is partial: it
never stands in for a complete or document selection's structural pass. A
later passing partial row preserves an earlier complete pass; a later failed
partial task still displaces its prior pass. In an export, `launchpad update --finish` fetches what the checkout lacks and
fast-forwards clean main before bootstrap, and release-close recovery, `worktree finish` and
`npm run harness` restore the verified carried runtime instead of building
omitted sources; bootstrap is the named manual recovery command (WO-226).
Sync refuses a feedback edition whose judged sources require a live episode
and manual baseline fingerprints. It mints no role baseline: the generated
role roots are judged by `node scripts/harness.mjs check`, which fails naming
a committed root whose bytes differ from the emitted ones
([WO-276-D014](../evidence/WO-276/decisions.md#wo-276-d014--the-role-baseline-chain-is-removed-step-a5)). Host admission refuses a Node outside the
root `engines.node` range, naming both, and measured warning or critical
memory pressure, and records its sampled values. A gate started inside a
running gate, under a lease that gate holds and the new one validates,
stands on that gate's admission at warning pressure, which the run may
itself have produced, and says so beside its sample; it refuses at critical
pressure alone
([WO-276-D140](../evidence/WO-276/decisions.md#wo-276-d140--a-gate-started-inside-a-running-gate-stands-on-that-gates-admission-at-warning-memory-pressure-on-the-operators-direction-that-a-suite-which-cannot-run-on-this-machine-is-defective)).
On macOS the host task also prints the resident memory of the file-events
daemon (`fseventsd`) at every start and refuses above 1 GiB, naming the
restart that clears it, which needs an administrator. The refusal is a
precaution: the one daemon seen above that size reached 15 GiB over the
next day of gates and returned to megabytes only when it was restarted,
and what made it grow is not established
([WO-276-D144](../evidence/WO-276/decisions.md#wo-276-d144--correction-what-the-daemon-comparison-established-and-what-wo-276-d142-and-the-gates-refusal-said-beyond-it-the-thirty-seventh-critics-three-points)).
A gate started inside a running gate prints the same reading and is admitted
([WO-276-D142](../evidence/WO-276/decisions.md#wo-276-d142--a-gate-shows-the-file-events-daemons-size-at-every-start-and-refuses-above-1-gib-after-a-restart-showed-the-daemon-healthy-and-a-measured-comparison-showed-that-where-the-gates-files-are-made-does-not-matter)).
For complete/plain
and review selections it also refuses an exhausted dispatch wall-clock or
complete-run bound; the stopped row records every exceeded metric, value, ceiling and
owning dispatch. Failed and interrupted admitted complete selections consume a
run. A recorded host refusal or an unrun host consumes none, including memory
pressure and unavailable standing; older rows without admission evidence keep
their historical interpretation. A focused `--only` selection does not. The bounded wrapper refuses a new
probe at the same standing, preserving focused reproductions and listings for
diagnosis. Every refusal names how the operator continues the dispatch, by
saying so or, in a phase of an order, by its lifecycle phrase sent again, and
`analysis:` after that; an operator override suspends Claude's hook refusal.

Each order's **Preflight:** field names the suites its change touches, each
as `npm test -- --only <suite>`, the spelling the handoff reads. The
executor and each repair finish formatting and regeneration, then run the
checks the order's closeout selection names (below): for a launchpad order,
one complete run, `npm test -- --review`, in the background and never under
the bounded probe wrapper. If it fails, finish the named repair and its
write-backs, format, and start a fresh complete run with `--keep-going`, so
that one run names every suite that still fails. The run that failed judges
its own repair: the repair takes no review round, and the handoff's review
line counts its changed lines as unreviewed
([WO-276-D021](../evidence/WO-276/decisions.md#wo-276-d021--the-role-text-of-steps-a6-a7-a9-a11-a12-and-a15-and-the-installed-roots-bytes)).
Synthetic lifecycle tests belong to the product
preflight: `resume --fixtures-only` must pass before later product suites,
including with `--keep-going`. The separate `resume-docs` selection retains
the two legacy comparisons that read current control and evidence records;
those reads remain in the fresh document gate. The complete run schedules
first the suites whose latest execution failed, then those whose inputs changed after the newest
gate row, then the suites this branch changed, so a stale assertion fails
within minutes rather than at the end of the run. A complete run composes
nothing from `--only` rows: a focused pass of every Preflight suite followed
by a complete run executes each suite twice, so `npm test -- --only <suite>`
serves to reproduce one failure, not to precede the complete run. After the
complete run passes the role writes its report, since a review gate admits
no record writes while it runs and a judgment is written with its evidence;
`npm run test:docs` runs once after the last document edit; then the result
is recorded. Completion consumes the passing complete row at the current
code identity, or the passing structural and focused rows there, together
with the newest passing document row for the exact candidate tree, records
their evidence references and runs no gate itself. Reports, decisions, indexes
and all other public documents are part of that tree; editing them after the
document run requires a current row, except inside the order's own evidence
directory: a document run on a `wo-NNN` branch also records the tree without
that directory, so the decisions and handoff its completion requires, written
after the run, keep the row standing; a row that does not record that tree
binds the exact tree, and a further document run on a tree changed elsewhere
after the complete run is reported as a handoff failure
([WO-238-D015](../evidence/WO-238/decisions.md#wo-238-d015--a-document-row-stands-for-the-tree-without-the-orders-own-evidence)). Product evidence retains its existing code
identity boundary; arbitrary configured record roots cannot exempt source.
The verifier consumes the same rows and reproduces a finding with `--only`. A queued order's older
instruction to follow Preflight with a complete run is read under this
handoff rule.

Final review integrates main and rejects a known-bad candidate before the
expensive validation: each blocking claim of the verification sequence is
reproduced with `--only` or the bounded probe route, and a reproduced
blocker goes straight to a truthful failing review and its repair, without
a complete run. Otherwise it finishes source edits and formatting, then
reuses the passing complete review row at the integrated code identity when
one exists, whichever role recorded it: the identity, not the dispatch time,
says what was tested, so under serial orders an integration that brought no
change costs no second run. Only when that identity has no passing complete
row does it start `npm test -- --review` in the background, never under the
bounded probe wrapper (which gives a test selection, complete or by name, a
six-hour outer bound, `probe.test-selection`, in place of an ordinary
command's 900 seconds, `probe.command`; an explicitly
bounded live lifecycle probe can set `--timeout-seconds` from 1 to 21600
without changing memory protection or the command's own deadlines),
awaiting it with `node scripts/harness.mjs evidence --wait`. After it passes,
write the FINAL report and record, render the publication and read it. A
review gate admits no record writes while it runs. Run `npm run test:docs`
once after the last document edit and record the result. Completion consumes the newest passing complete review
row at that identity and the newest passing document row for the exact candidate
tree, and runs no gate itself; a newer failed run at the same identity displaces an older pass. No
pass crosses a code identity. Source changes require a complete row at the
new identity; report and generated-document edits do not. Target orders
retain their repository's declared target gate and the launchpad document
gate.

The checks an order owes at its closeout are one selection, `closeoutScope`
in `scripts/lib/closeout-scope.mjs`, and every reader names the same checks:
the executor's and the reviewer's briefings end with it, as a target order's
verifier's does, and `npm run resume -- briefing` prints it again, read-only,
as the order stands; `worktree integrate` prints it as owed by this order,
apart from what main's merge touched; `implementation-ready` and `repair-complete` record it as one
advisory. Every order owes the launchpad document gate. A launchpad order also
owes one complete run, its own repository's gate. A target order owes its
registered target gate, with `--review` when a criterion names a review
form, and the complete launchpad run only where its launchpad changes reach
what that run judges: machinery it changed (launchpad source or
configuration, a kit file, a declared input of a suite the complete run
executes, or a record the gates read as input, such as
`docs/control/budgets.json` and `docs/evidence/current.json` with its
editions), a machinery conflict it resolved at integration, or a criterion
that names `npm test`. A target order whose criteria name only its target
gate and the document gate therefore owes no launchpad complete run when its
launchpad changes are documents and records. The order's changes are the
paths that differ from the commit its activation checkpoint was taken on, or
from the main commit its latest integration took in, plus every conflict its
integrations resolved; paths main's merge brought in unchanged are main's,
gated there, so an integration that only adopted main's kit changes adds no
run. An input the selection cannot read or classify (the order, its
registration, its activation base, an integration receipt, the runner's
suite declarations or a path outside the known locations) keeps the complete
run and names the uncertainty in its reason. The selection runs no gate,
supplies no passing row and adds no refusal: completion still consumes only
the rows its criteria name
([WO-243-D003](../evidence/WO-243/decisions.md#wo-243-d003--one-closeout-selection-three-readers),
[WO-243-D004](../evidence/WO-243/decisions.md#wo-243-d004--what-counts-as-the-orders-launchpad-change-and-how-a-path-is-classified),
[WO-243-D005](../evidence/WO-243/decisions.md#wo-243-d005--a-criterions-words-take-precedence-over-the-changed-paths)).

Scheduling adds priority leads to each task's declared priority: unresolved
failures receive 3000, sources changed since the last product gate receive
2000, and older branch changes receive 100. Failed and newly changed suites
lead; the smaller branch lead lets unchanged exclusive work precede shared
branch work, while preserving branch work's priority over ordinary unchanged
shared work. The exclusive suites run as one convoy: each takes the highest
priority any of them holds and they stand together in the queue, in the
order their own priorities gave, so heavy work drains for them once. A heavy
suite whose lead is above the convoy's (it failed last and no exclusive
suite did) still starts before it; when one exclusive suite changed and the
others did not, the unchanged ones run ahead of a heavy suite that changed,
which waits the convoy's length ([WO-276-D047](../evidence/WO-276/decisions.md#wo-276-d047--part-d-as-built-the-control-and-what-it-can-show-the-convoy-the-shards-the-file-order-the-conditions-reading-and-the-cases-that-follow)). The scheduler stops starting tasks
after the first
failure, lets running tasks finish, and records the first failure and unrun
tasks. `--keep-going`
continues independent work without bypassing failed prerequisites. A stop
request or SIGINT, SIGTERM or SIGHUP records only tasks already finished,
with `stopped: true`; a stop before any completion records nothing. A stopped
row supplies no passing claim. An execution finishing after its row was
recorded also supplies no pass. Launchpad declares its files in
update/refresh, export/verify and seeds/staging order, at most two at a time,
each under the default task limit (`suite.default`, 45 minutes at the kit's
figure) and with two host slots. Measured light
files can still run first beside an exclusive task. Declaring the longer
update file first aims to reduce the tail when only one heavy file fits;
the required tasks, assertions and admission limits are unchanged.
Target-worktree declares its close file first for the same reason: it takes
most of the group's time ([WO-276-D047](../evidence/WO-276/decisions.md#wo-276-d047--part-d-as-built-the-control-and-what-it-can-show-the-convoy-the-shards-the-file-order-the-conditions-reading-and-the-cases-that-follow)).

The host-lane registry records the first acquirer's capacity, the lesser of
eight and half the logical processors, at least one; later clones inherit
it. WAIT lines label each holder's relation to this checkout; the summary and
recorded `hostLaneWait` report the union of wait intervals, with overlapping
relation-specific unions. Compact relation changes retain attribution beyond
the 32-entry detailed diagnostic cap. Unknown includes lock waiting and time
before the first capacity observation; legacy rows have only their retained
history. `node scripts/harness.mjs lanes` reads live
holders and recorded capacity without taking the lock or changing records;
its snapshot can be transient. The slow document condition shows wall-clock
and execution-only medians, marks contended samples and judges execution cost
on the latter (WO-229 D001); failed samples remain unavailable.

At the measured eight-slot capacity, structural host requests are `format` 3,
`configuration-root` 2, `registrations` 2, `declarations` 4, `generated` 2,
`host` 2, `kit-verify` 2; an instance's `configuration` task, one process
that loads one configuration, asks for 1 and is not yet measured.
These requests are capped by the available local reservation on smaller hosts;
the local serial structural phase keeps every local lane. The
[measurement and sizing decision](../evidence/WO-229/decisions.md#wo-229-d002)
retains CPU, RSS and wall observations. The operator-authorized declarations
exception in [D022](../evidence/WO-229/decisions.md#wo-229-d022--authorize-declarations-at-its-measured-four-slot-need)
uses its measured four-slot need, including CPU headroom and the memory screen;
other tasks retain the strict half-capacity criterion. The staggered sibling
fixture bounds document waiting below the complete gate's longest task and
asserts further complete-gate admissions after the last document admission. Admission still has no
fairness guarantee. A task's memory budget is the gate share divided by that
capacity, and the host
structural task compares it with the maximum task RSS in the three baseline
passing rows. A refusal names `memory.gateShare` and the minimum share that
would admit that observed peak at the recorded capacity; it also says when
that value exceeds `memory.hostShare`. The operator can increase the gate
share only within the host share, or use a host with enough memory. The screen
retains its observed-peak limit; it does not assert a future worst case.

Session registrations and unwrapped bare work use the per-lane task budget,
not the whole gate share. They represent one task without a measured parallel
gate reservation; granting each a full gate share would multiply permitted
memory outside admission. The bare-group limit is the least live registered
task limit, capped at the default physical-memory task share.

Two exclusive suites, the hook suite and process-debt, keep a full host
reservation and lend nested leases to their own task and up to two local
light peers; sync-fixtures and worktree-integration hold the whole host
alone ([WO-276-D050](../evidence/WO-276/decisions.md#wo-276-d050--part-ds-comparison-54-minutes-before-and-42-after-what-the-pair-shows-worktree-integration-declares-no-overlap-and-the-part-closed)). Another gate cannot
fill the reserved overlap with heavy work. Only shared tasks whose every
held baseline sample is below 60 seconds and 512 MiB RSS may use those spare
lanes. The exclusive task's
shared deadline declaration has at most three concurrent tasks and a factor
twice that declaration, up to six; nested gates remain inside its inherited
reservation. The hook suite's cases run as three shards inside its
reservation: a row may declare `shards`, each shard is a process of the
row's own command that registers the cases whose title's hash falls in it
(`scripts/lib/test-shards.mjs`, from which the suite's files take `test`),
the shards share the lanes the row reserves and are admitted together, and
light peers beside them stay within the row's overlap. A case is in exactly
one shard and a new case needs no registration; with no shard named every
case registers, so one case still runs by its name under the bounded
wrapper. A shard's deadline declaration counts the other shards with the
light peers ([WO-276-D047](../evidence/WO-276/decisions.md#wo-276-d047--part-d-as-built-the-control-and-what-it-can-show-the-convoy-the-shards-the-file-order-the-conditions-reading-and-the-cases-that-follow)). Target-worktree's
close, start, publication and release files run two at a time, each under
the default task limit. No list of case titles is kept for those files
or the launchpad's: a case of the runner's tests reads the top-level
registrations of every suite file through the source reader and refuses a
file that declares one title twice, the fault that makes a name pattern
select the wrong case. The vertical row runs one task a file; how a
statement's wording is classified is a table in the skeleton's tests, and
the end-to-end file keeps one case for each statement class and outcome
([WO-276-D053](../evidence/WO-276/decisions.md#wo-276-d053--part-e-as-built-case-titles-checked-for-duplicates-no-per-case-time-bound-a-fixed-self-host-edition-the-statement-wordings-as-a-table-and-one-vertical-task-a-file)).
The [WO-222 measurement](../evidence/WO-222/README.md) compares these levers
with a before median of 2,538.373 seconds and a three-fresh-run after median
of 1,668.518 seconds, 34.2682% lower, with no outer task deadline hit. The
combined comparison retains all three levers; it does not isolate their
individual contributions. Summed task duration increased, and the target-worktree
group span improved by 9.24%; the evidence keeps those tradeoffs and the
reversal condition alongside the complete-run gain.

The maintained [gate-execution architecture record](../architecture/gate-execution.md)
connects earlier scheduling and reuse decisions, their measured reversals and
research from books and public implementations. Orders changing these surfaces
cite and update that record alongside their ordinary decision files. It separates
the implemented capacity and file lanes from proposed fair host admission, its
mixed-version boundary and optional future host resource profiles.

The [WO-216 measurements](../evidence/WO-216/README.md) retain the base's
seven complete and seventeen document failures with their task timelines,
three timings of the reused checks it names (the `siblings` and
`baseline-fingerprints` checks were not timed at the base), the handoff
structural phase and its
individual tasks, and each split launchpad file. The base direct-check
medians were 7.204 seconds for formatting, 6.097 for configuration,
0.591 for registrations and 0.215 for declarations; no structural phase
existed at that base. The split file tasks measured 164.231 seconds for
export, 247.940 for update and 4.863 for seeds, each within its own
900-second deadline. The five closes after this order judge the design
against 11 complete runs, 1.3 late structural-class failures and 545 gate
task minutes per closed order. Any statistic not below its baseline reopens the decision; isolated check
timings do not establish that outcome. At the first of those closes
(WO-221, 2026-10-19) the window held fifteen complete runs (four stopped,
eight failed, three passed), no late structural-class failure and 691 gate
task minutes, under three operator scope expansions that changed the gate
process mid-order (WO-221 D016 to D020); the
[2026-10-19 pass](../planning/passes/standard-pass-2026-10-19.md) §3 reads them,
and WO-222 takes the capacity levers D019 measured.

## Model-specific notes

Behavioral guidance rots across model generations; that is why it lives in
this repository as typed mechanisms and docs instead of prompts. If an
instruction here fights your model's defaults (e.g., built-in verification),
flag it in your result rather than ignoring it.

State the harness, version, model, effort and source actually run in the
result and in the completion flags; §Operator resume phrases step 3 carries
that contract, the record's `actor` rule and the `ultra` spelling
normalization. The per-harness observations that lived here moved on
2026-09-20 (WO-090), each to one home, and this section keeps the pointers:

Independent verifiers use `xhigh` rather than `max`. A verifier launch may cap
provider spend at USD 5 when the selected transport exposes a hard dollar-cap
control. A recorded budget on a transport without that control is a limit
declaration, not an enforced cap, and must be reported that way.

**What a spawned worker runs is one table**
([decision](../evidence/WO-276/decisions.md#wo-276-d077--worker-models-as-redesigned-on-the-operators-direction-models-are-rows-of-data-workers-are-names-an-instance-binds-to-them-one-resolver-and-two-commands-answer-every-launch-and-no-worker-definition-hook-or-sentence-names-a-model)). A worker, reviewer, refuter, live episode or probe that a
session or a kit command launches runs what its name resolves to in the
worker table: the kit's models and workers
(`packages/skeleton/src/worker-models.mjs`, the one place the kit names a
model that a worker runs) with the instance's `dotln.models.json` and the `workers` section of
its `dotln.config.json` over them (the kit guide's passage on what each
worker runs gives both shapes). The kit's rows are the four models the
operator named for workers, `opus` and `fable` for Claude and `sol` and
`astra` for Codex, and the two the resident's judge already ran, `sonnet`
and `luna`, each with its exact id and effort; and four workers: `default`,
which a launch that names nothing and every driven phase runs; `advanced`,
each provider's stronger model, which runs when the operator asks;
`verifier`, which a driven independent verification runs; and `judge`, which
the resident's always-on judge runs where a bind names no model. `worker-catalog.mjs` beside the
data is the one interface: `workerTable` merges the table and judges it (one
namespace, so a name means one thing), `resolveWorker` answers a worker's
name, a model's name or a model's exact id for a provider, an effort given
for one launch standing over the table's, and each provider's adapter says
how its own sessions launch what was resolved. Every reader takes its answer
there, through `scripts/lib/worker-launch.mjs` for a launchpad: the
generated definitions, the review helper, the refuter, the entropy reviewer,
whose `--model` names a worker or a model as any launch does and whose
transports otherwise run `default` for their provider, and the drive. No role's
text, hook or worker definition's name holds a model, and the host probes
launch the `default` worker's. What still writes a model of its own is a
script that regenerates a dated record, which keeps the model that record
measured, by the rule at this section's end. The Entropy Reducer's compiled
reviewer is the kit's own `default` worker for Claude, read from the kit's
rows, so an instance that binds another default launches a substitute
reviewer, which its receipt says
([decision](../evidence/WO-276/decisions.md#wo-276-d078--part-js-rebuilt-half-closed-rolling-review-31-and-the-fifth-attack-pass-judged-the-host-probes-launch-the-default-worker-from-the-table-and-what-in-the-kit-still-writes-a-model-of-its-own-is-named)).

A session finds its worker by command and by its own judgment. `npm run
worker -- list` prints every worker and model with what each runs and where
each value was written; the session maps the operator's words to one name,
uses `default` where they name none and asks where they fit no entry or
several; `npm run worker -- show <name> [--provider <provider>] [--effort
<level>]` prints this session's launch of it and the `--worker-type` a direct
refutation receipt takes. No code matches a word loosely, and no dispatch
line selects a worker: each host's prompt hook is given the table's names
only so that a line which closes with them (`resume: next astra; keep it
short`, `resume: verify fable 5.2`) still dispatches its phrase and is
journaled as that phrase, while a line that closes with any other word stays
prose. A kit launch names a worker or a model with `--model <name>` on
`npm run worker -- review` and `npm run plan -- refute`, with
`--effort <level>` for that launch; without the flag it runs `default`,
another provider's model is refused naming the host's own, and an unknown
name is answered with every name the instance has.

How a launch reaches its model is the provider's adapter's to say. The kit's
command-line transports pass the exact id and effort. A Claude session
launches the one generated type, `.claude/agents/dotln-worker.md`, whose
`model` and `effort` lines are `default`'s for Claude: as it stands for
that model, with `effort` on the call where the launch differs, and for
another model with the row's `family` as the call's `model` and its effort,
since the host's launch takes a family and not an id. The host resolves the
family, so `show` marks that launch as not exact and the record carries the
model the host reports (observed on Claude Code 2.1.322: the family `fable`
ran the kit's Fable row's id, and an effort on the call stood over the
definition's). A model row with no family is launched by the kit's command
only. The generated lifecycle definitions (`dotln-executor`,
`dotln-reviewer`, `dotln-release-close`) hold `default` for the phase
workers a router spawns, and `dotln-verifier` holds `verifier`. The host's
[subagent documentation](https://code.claude.com/docs/en/sub-agents)
documents both fields, per-call model precedence and `/tasks` model/effort
readback (checked 2026-10-05). A Codex session spawns with `spawn_agent`,
`fork_turns: none`, the exact `model` and `reasoning_effort`, and opens the
brief with the worker's standing rules, which `show` prints as the launch's
preamble, since a spawn reads no definition; the kit emits no Codex agent
file. A review worker on the other host launches through `npm run worker --
review --host codex|claude` (§Review helper and round reports), and its
`WorkerLaunched` journal row records the model and effort it launched with
their source, the name it was launched by and whether the launch named one,
and the host's own readback where its CLI prints one. Generated-definition
and call arguments are launch selections, never proof of effective effort.
Report the host's readback or that it reports none; a root's own selection
does not decide the worker's. A script that regenerates a dated record keeps the
model that record names and says so beside it; the attestation records what
ran.

**Hosts are elections.** A host's surfaces are emitted only where the
instance runs it: `features.host-codex` and `features.host-copilot` are off by
default, and an undeclared row is inferred on from the instance's own
committed control log, an attestation whose harness names the host
(`resume.jsonl` or an order segment); an observed version in
`docs/discovery/environment.json` turns no host on, and the feature table
names it as showing the host without an election
([decision](../evidence/WO-276/decisions.md#wo-276-d057--part-g-as-judged-the-seeds-name-claude-code-alone-a-discovery-record-turns-no-host-on-the-operators-commands-are-a-generated-page-and-what-core-should-hear-is-one-file)). The ignored
session journals are never read, so a clone and its origin infer alike. Claude's profile is always in the
bundle; the Codex profile (`.codex/` and `.agents/skills/`) and the Copilot profile
join it
when their rows are on, and the manifest's `profiles` and residue name only
those. This repository attests Codex and elects Copilot, which only its
discovery record showed, so its bundle is unchanged; a fresh export is
Claude-only
([decision](../evidence/WO-258/decisions.md#wo-258-d003)).

**Codex CLI 0.166.0 and the driven close (WO-247, read 2026-11-01).** Under
the default `drive.sandbox: host` election a Codex phase runs under automatic
review (`--approve-for-me`): a separate reviewer agent judges each request to
leave the sandbox from a compact transcript and the exact request, and prints
its verdict on stderr while the `--json` stream shows the item as `declined`
with no reason. It admitted every lifecycle command of the executor, verifier
and reviewer and the release-close handoff command, and declined the close
helper `release.mjs close WO-NNN --publish` because the launchpad's own handoff
had told it the helper authorizes an annotated tag and a GitHub Release, which
a no-release close does not do; the handoff now states each order's actual
effect. The drive retains the declined item with the printed reason, stops at
`awaiting-close` naming the attended close and the admitted `--host claude`
re-entry, and never retries a declined launcher. An operator's own Codex drive
session runs no `harness begin`, so its router usage stays unknown; only the
live fixture's Codex router begins with its order (WO-192-D101). The diagnosis
and the runs are in [WO-247's diagnosis](../evidence/WO-247/codex-close-refusal.md)
and [native qualification](../evidence/WO-247/native-qualification.md).

**Codex after compaction: the operator's messages are restored (WO-254).**
After a compaction a Codex session can answer an old message, drop a request
the operator made mid-dispatch, such as to pause before the final gate, or
reply and go idle. The generated prompt hook therefore journals each operator
message of a dispatched session as `OperatorMessageObserved` (source
`codex-prompt-hook`) with its form class, digest and byte count and, for a
lifecycle phrase, the phrase, and keeps the text, cut at 64 KiB, in the
session's ignored `<key>.codex-messages.jsonl` beside the journal rather than
in it, so the journal's rows stay metadata.
The compact `SessionStart` context restores, after the task sentence, every
operator message since the dispatch began, verbatim and oldest first: each is
bounded once, cut before a character that would not fit at 64 KiB when it is
captured, and nothing cuts it again, so no instruction is lost to the others'
number or length; the context grows with what the operator said in the
dispatch
([round 2](../evidence/WO-254/decisions.md#wo-254-d041--every-captured-message-is-restored-verbatim-with-no-cut-across-messages-round-2-c-f3)).
A message typed while a recovery control is open is journaled and its text is
not kept, so a compaction restores no instruction of a pause or an override
that has ended
([decision](../evidence/WO-345/decisions.md#wo-345-d015--codexs-hook-journals-a-prompt-typed-under-a-recovery-control "Core evidence")).
The context says that a request among them still stands, that a question is
answered and changes nothing by itself and that none is a new dispatch; the
adapter interprets none of them. The first `Stop` after a compaction journals
one `compactionProbe` row against the task the latest compaction before that
stop saved, naming the first assistant message after that compaction, read
from the turn's transcript, with its digest, byte count, phase, time and a
240-byte excerpt; an earlier compaction in the same turn has no separate
sample, since each `PostCompact` replaces the saved record; when the
transcript cannot be read the stop's last message stands in, labelled
`stop-last-message`
([round 1](../evidence/WO-254/decisions.md#wo-254-d029--the-compaction-probe-names-the-first-reply-after-the-compaction-read-from-the-transcript-round-1-c-f4-k-f3),
[final review](../evidence/WO-254/decisions.md#wo-254-d050--final-review-the-probe-wording-says-which-compaction-a-stop-samples)).
A later reading can then judge whether the restored context was taken up. WO-054's native probe
registered no prompt hook, so no native run has yet observed the prompt
event's delivery; the capture, the restored messages and the turn release
(§Discipline, Codex continuity after compaction) are proven by fixtures, and
a session whose prompt hook never fires keeps its reservation until
completion, as before
([WO-254](../evidence/WO-254/decisions.md#wo-254-d011--the-operators-standing-instructions-ride-the-codex-compaction-record)).

A direct refutation receipt's `workerType` names the launcher that ran:
`dotln-worker` for a Claude launch of any model, which an omitted
`--worker-type` records, and `codex-spawn-agent` for a Codex spawn.
`dotln-worker-fable` and `dotln-worker-astra`, which an earlier kit emitted
as per-model definitions and recorded, still read in a receipt and are
written by no launch now. This field attests to the launch type, never to
effective model or effort. Older receipts lacking it retain their original
bytes and do not acquire invented readback (WO-226).

- Required attestation fields, `unknown`, Codex thread readback, the
  `--account-label` grammar, the Codex 0.154.0 effort probes and the WO-126
  CLI version-line observation with its session-detection channels are in
  [`docs/AI-HARNESS-SECURITY.md` §Harness version, model and effort readback](../AI-HARNESS-SECURITY.md#harness-version-model-and-effort-readback).
- Claude Code's selected-session readback (`CLAUDE_EFFORT`, source
  `claude-session-readback`, WO-157) is in the same section.
- Copilot selected-session readback, its completion line and its counters
  are in [§Copilot CLI](../AI-HARNESS-SECURITY.md#selected-session-readback-completion-and-counters).
- Control-event timing (WO-028) and the separate dispatch usage channel
  (WO-126) are in the playbook's
  [resume command surface](../PLAYBOOK.md#resume-command-surface).

The [WO-090 relocation table](../evidence/WO-090/README.md#relocation-table)
accounts for every paragraph that left.
