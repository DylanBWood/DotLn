# DotLn documentation

## Map

```
../README.md       repo front door — what DotLn is, what runs today, horizons
../scripts/kit/    templates the launchpad export renders (npm run launchpad -- export)
docs/intake/       raw, local-only (gitignored) — the founding dump lives here
docs/PLAYBOOK.md   the operator's canonical loop (models, worktrees, verify)
docs/AI-HARNESS-SECURITY.md
                   dated Claude/Codex/Copilot host posture and retained setup references
docs/LEGAL.md      decided licenses, contribution rule, and remaining distribution gates
CONTRIBUTING.md    outbound licenses, DCO sign-offs, clean-room boundary, and review route
docs/product/      the blueprint: vision, principles, domain model,
                   architecture, interfaces, patterns, roadmap, execution guide,
                   publication compiler, audit/resilience map, IR compatibility,
                   how work runs, what each document says,
                   the προτείνω first-party application thesis,
                   the candidate end-user workstream application,
                   and the five UIFA human roles
docs/publication/  audience/status index, audience outlines, shared sample,
                   implementation overlay template, and staleness proof
docs/planning/     README.md — the planning entry points; capability inventory,
                   human recommendation/preflight map, the dated planning-pass
                   documents and retired planning records under passes/, and
                   immutable blinded refutation receipts under refutations/
                   (npm run plan -- refute);
                   sequence.md — the proposed order, the one input to the
                   index and the refutation subject;
                   followups.json — the follow-up register, followups.md how
                   to read it; cost-table.json — generated plan costs
                   entropy-reviews/ — generated accepted-finding rows per
                   Entropy Reducer review
docs/lineage/      idea-ledger.md — append-only idea history;
                   README.md — generated section/line and lifecycle index;
                   decisions-index.md — generated per-order decision index;
                   remining/ — bounded re-mining runs over the ledger;
                   resolutions.md — settled founding tensions;
                   inspirations.md — best-known public influence register
docs/decisions/    ADRs — settled questions
docs/proposals/    filed Entropy Reducer proposal packets (filing is not promotion)
docs/work-orders/  stable scope addresses + the generated evidence index:
                   README.md (the work ahead) and HISTORY.md (settled orders)
docs/siblings/     generated sibling registry (node scripts/siblings.mjs index):
                   one entry per declared sibling with purpose, upstream
                   relation, kit version, build hash and receipts; siblings.json
                   is the once-per-sibling declaration
docs/verifications/ immutable numbered verifier reports, grouped by work order
docs/final-reviews/ immutable numbered closeout reports and PR handoffs
docs/control/       legacy resume log, per-order segments, generated overview,
                    and the separate plan-refutations.jsonl override log;
                    entropy-reducer.jsonl — the Entropy Reducer review log;
                    budgets.json — caps, cold-start ceilings and acceptances;
                    time-limits.json — a root's own time limits for its gate;
                    absent here, so the kit's figures apply (npm run limits);
                    documents.json — the reader entry points and the kinds
                    their paths do not say; document-moves.json — where moved
                    documents went; doc-baseline.json — the document gate's
                    activation baseline;
                    outward-vocabulary.json — the outward lint's commit types
                    and review words (`reviewTerms`)
docs/control/local/ ignored gate/session/usage observations, private terms and opaque account-label meanings
docs/evidence/      per-order decisions, handoffs, evidence editions, bounded
                    comparisons and fixture transcripts; current.json — the
                    edition each evidence kind currently reads; siblings/
                    holds export/update and starter-refresh receipts, the latter
                    carried from release close by the next worktree start
docs/releases/     historical v0.2.0 records + forward tag-manifest template;
                   later immutable manifests/notes live in annotated tags
docs/discovery/    labeled machine-audit outputs, runtime target maps, and the
                   bounded local-inference capability packet
docs/instance/     generated and reviewed instance projections; currently the
                   Entropy Reducer operator guide, residue, refutation plan,
                   and run evidence
```

## Directory pages

- [docs/evidence/](evidence/README.md) — what the evidence root holds and how
  its editions are read.
- [docs/final-reviews/](final-reviews/README.md) — the closeout reports and
  pull-request handoffs.
- [docs/retired/](retired/README.md) — proposals retired before activation,
  kept byte for byte.
- [docs/lineage/remining/](lineage/remining/README.md) — the re-mining well.
- [docs/work-orders/TEMPLATE.md](work-orders/TEMPLATE.md) — the work-order
  template.

Pipeline status: founding intake ingested and synthesized (2026-08-30). The
blueprint is the plan; execution normally proceeds work order by work order. An
`ideation:` prefix dispatches the full intake → clean-room synthesis → ledger →
product-doc pipeline unless it explicitly says capture-only. Fresh sessions
follow `docs/product/07-execution-guide.md` §Operator-opened ideation mode
without requiring the operator to restate those stages. A `planning:` prefix
dispatches the doc-only planning pass described in the same guide.

After ideation intake during an active work order, execution continues through
the evidence gate to ready to verify unless the operator explicitly requests a
pause or capture only.

The document gate (`npm run test:docs`) runs
[`scripts/docs-check.mjs`](../scripts/docs-check.mjs): edit product facts in place;
put receipts in the order's evidence README and candidates in the planning map.
The [roadmap](product/06-roadmap.md) holds the release ladder, exit criteria and
generated release history; its candidate and capability-policy sections live in
the [planning map](planning/work-order-map.md#moved-from-the-roadmap-2026-09-30)
with their slugs and register history preserved (WO-087).
Every committed document is standing, record or generated, derived from its
path with the overrides and the reader entry points in
[`control/documents.json`](control/documents.json); the check refuses an entry
point that names a record and a red tag a planning pass left undisposed, and
reports a standing document no entry point, link or program reaches. No byte
ceiling judges a document. The roadmap's release history between its
`dotln-release-history` markers is the one registered generated block, whose
rows the check compares with their recorded tags; any other marker pair exempts
nothing. A moved document keeps its bytes, and
[`control/document-moves.json`](control/document-moves.json) says where it
went. The [activation baseline](control/doc-baseline.json) identifies existing
receipt labels, candidate headings, decision dispatch fingerprints, historical
broken links and historical private-path lines; it is not regenerated to admit new
violations. A new or edited line naming an absolute home path fails in Markdown
and in a JSON, JSONL, log or text record under the document roots, and a private
temporary path fails in Markdown; write a repository-relative path or a
placeholder instead. Decision dispatches
use a control prefix and at most 240 characters of paraphrase; review still
judges paraphrase. Links cover public root/configured-document Markdown,
including generated indexes, full heading slugs, explicit anchors and GitHub
line references; code examples, ignored private files and package fixtures are
not document navigation. Relative links resolve from the Markdown source file,
including stored PR and release bodies; this does not establish navigation on a
published PR page. Pending report IDs in the generated work-order index become
links only after a verdict is recorded; missing completed reports still fail.

The check also lists, and never refuses, each paragraph a branch adds or
changes in a standing document that runs past the figure in
[`control/budgets.json`](control/budgets.json) (`documents.paragraphWords`,
120 words when unset): a long paragraph is a smell for the stage at hand to
read and, where it is hard to follow, rewrite.
`node scripts/docs-check.mjs --long-paragraphs` prints every standing
document's.

## Host-posture correction — 2026-09-25

[WO-161](work-orders/WO-161-sandbox-vocabulary.md) aligns generated Contributor
instructions, the [playbook](PLAYBOOK.md#harness-safety-baseline), and the
[execution guide](product/07-execution-guide.md) with the operator's standing
choice: no host sandbox in Claude Code, Codex or Copilot. The
[ADR-0003 amendment](decisions/0003-personal-ai-harness-security.md#amendments)
records that direction; the [security note](AI-HARNESS-SECURITY.md) retains
mode-specific setup references. `host-confinement.mjs` detects restrictions;
it does not create a sandbox. Historical evidence keeps its original labels.

## Why intake is gitignored

`docs/intake/` is excluded from Git so unfinished personal ideation can stay
local while it is reconciled. Gitignore is not a security boundary: employer
code or configuration, credentials, internal identifiers, proprietary API
shapes, and managed-host details do not belong there or anywhere else in this
repository. If raw material contains any of those, stop and quarantine it
outside the repository rather than reading it into the synthesis pipeline.

Ordinary raw ideation is synthesized and rewritten into committed product docs.
An operator-authored public draft may retain exact wording only when the
operator explicitly directs that filing and the committed surface records its
provenance; a local compaction-safety copy of the same message does not become a
second source. Both paths still pass the employer/credential boundary, and raw
intake remains ignored rather than moved into Git.

## Private account-label meanings

The optional account-label mapping belongs in the separate ignored
`docs/control/local/account-labels.md`, with one line per label and its private
meaning. Control commands do not interpret the mapping. Only the opaque label
enters the public control attestation, using the
[playbook's per-terminal setup](PLAYBOOK.md#who-does-what). Closeout copies and
byte-verifies the file as opaque retained material; receipts omit its contents
and content hashes.

## Dumping into intake

- `chats/` — transcript exports, any format. Name them so order is recoverable.
- `images/` — screenshots, mockups, whiteboard photos, sketches.
- `notes/` — anything you typed yourself.

No naming scheme required. Tell me when a batch has landed and I'll read it.

The intended surviving location is the main control-plane checkout's ignored
`docs/intake/`. A relative path in a work-order worktree is a different private
directory, not another view of main. Resolve main with
`git worktree list --porcelain` before looking up original sources as well as
before capturing new material. If access constraints require a provisional
capture there, keep the worktree and back the note up. The closeout helper
copies it into main before removal and verifies the destination bytes. A
different-byte collision keeps both copies with a `.from-WO-NNN` suffix;
`--dry-run` prints the plan without changing either checkout. Reconciliation
preserves raw material; it does not synthesize it or register it for re-mining.

Closeout also archives non-disposable ignored `docs/control/local/` records
under main's `docs/control/local/retained/WO-NNN/`. It preserves nested and empty
directories, reuses identical copies and retains both versions of collisions.
Main's active records and terms list stay intact; gate evidence uses its
existing handoff. The preview lists every preserved path without writes or
private contents, and verified copies survive interrupted retries. Unknown
ignored material and symlink escapes continue to prevent teardown.

## Backing up local intake

From the repository root, run:

```bash
npm run backup:intake
```

This creates a timestamped ZIP beside the project directory, for example
`DotLn-wo003-intake-20260831T190000Z.zip`. The archive contains only
`docs/intake/`, is validated before being finalized, receives owner-only file
permissions, and never overwrites an existing backup. The script refuses
symbolic links in intake so a link cannot pull unrelated files into the ZIP, and
refuses destinations inside the repository.

The command archives the checkout in which it runs. It does not merge a
worktree's intake into main, register that material for later re-mining, or
update the ledger and product docs. Treat the adjacent ZIP as a local snapshot,
not as external durability or semantic reconciliation; move it to a trusted
backup location and reconcile raw bytes separately.

To choose another existing or new destination directory:

```bash
bash scripts/backup-intake.sh /path/to/backup-directory
```

The ZIP is intentionally outside Git and may contain sensitive raw material;
move it only to a backup location you trust.

## Resuming the control loop

Fresh sessions resolve the canonical legacy log and per-order segments through
`npm run resume --silent -- status --json`; `docs/control/current.md` is the matching
human projection, never a script API. The normal operator interface is:

```text
resume: status
resume: times
resume: next
resume: fix
resume: verify
resume: final review
resume: release close
```

The corresponding executable/debug actions are `status`, `times`, `next`,
`fix`, `verify`, and `final-review`, invoked as `npm run resume -- <action>`.
`status --json` includes append-time and completed-phase timing; `times`
emits the separate read-only observation with recorded, recovered, and unknown
source labels, without backfilling the log or changing the projection.
The resolver rejects illegal phase transitions and prints the authoritative work
order and verification artifact to read. `release close` is the separate guarded
post-merge operation. For the first close after merge, use the publisher's exact
absolute command so the reviewed subject-worktree `release.mjs` performs the
main-checkout sync and cleanup; once that helper removes the worktree, a
recoverable rerun uses `npm run release -- close WO-NNN --publish` from updated
main. The action narrowly authorizes the annotated tag and its matching GitHub
Release.
Verifiers and reviewers record completion with the internal actions documented
in `docs/PLAYBOOK.md`.

## Config log

One line per `.claude/` or CLAUDE.md change (see execution guide):

- 2026-09-29: WO-172 adds the hand-written Shell rule to `CLAUDE.md` (commands run under zsh, 390 bytes) and regenerates the hook bundle so the observer hands the agent what the shell said about a command, at the call or after a failed one, and counts it locally; the reviewer's cold-start ceiling rises by the standing route. No refusal, permission or safety boundary moves, and personal settings are unchanged.
- 2026-09-25: WO-161 regenerates the role skills, hook bundle and `CLAUDE.md`
  residue to describe the operator's sandbox-off host posture; DotLn refusals
  and host permission settings remain the boundary. Personal settings are unchanged.
- 2026-09-19: WO-144 regenerates the fifth known-destination refusal, active-role root declarations bound to admitted authority grants, manifest provenance and both harnesses' role text; personal settings are unchanged.

- 2026-09-16: WO-133 regenerates per-session advisory suppression, registers the existing session handler for SessionStart under explicit operator direction, and preserves operator-supplied attestations in all six roles.

- 2026-09-11: WO-043 makes scope expansion and side questions first-party session commands, and requires actual Codex/Claude token measurements, activates executor support duties at ordinary entry, and equips Process Cost and Goal Alignment across all roles.
- 2026-09-11: WO-127 regenerates role procedures to record sourced costs, archive retained worktree control state and prepare owned projections before evidence. Generated hooks consume piped JSON asynchronously; all expensive test suites wait for preflights.

- 2026-09-09: WO-126 emits version-2 prose/advisory feedback, session-authored
  output observations, attribution settings, stable runtime snapshots and the
  direct-refuter skill. The authorized floor edit preserves decisions with
  sources and reopening conditions; one manifest line replaces fact residue.
  Pre-effect writer, permission and attribution guards remain enforced.

- 2026-09-08: WO-039 fourth repair regenerates the project hook runtime pins.
  Reservation instances are immutable: a session recording a new fact about
  its own reservation writes a new nonce-named file that names the one it
  supersedes, so a stale reclaimer cannot remove refreshed facts, and the
  operator release judges, retires and journals one observed reservation. The
  live-holder smoke's required denied effect is the writer guard's refusal.
  No skill, permission matcher or user-scope setting changes.

- 2026-09-07: WO-039 third repair regenerates the project hook runtime pins.
  The writer reservation becomes a directory instance whose recovery steps act
  only on the observed instance, so two sessions reclaiming the same dead
  holder admit exactly one writer; a pre-repair single-file reservation is
  migrated or reclaimed, never created. A refused Stop is reported once and
  its harness re-entry ends the turn with the obligation recorded; output
  refusals name twelve paths and the remaining count. No skill, permission
  matcher or user-scope setting changes.

- 2026-09-07: WO-039 second repair regenerates the project hook runtime pins.
  The writer reservation now records its owning harness process, reclaims a
  dead owner's reservation with a logged record, names a live holder in the
  refusal, and gains the operator commands `harness writer --show` (metadata)
  and `harness writer --release [--force]`. No skill, permission matcher or
  user-scope setting changes.

- 2026-09-07: WO-039 repair regenerates the project hook runtime pins and the
  executor/verifier/reviewer output-reading instructions. Verified ranges and
  bounded byte deliveries can complete large-output receipts; refusals identify
  missing paths. Scratch read auditing records attempted paths and counts, with
  native Read observation independent of scope enforcement. The work-order diff
  remains the output obligation; no user-scope setting or permission grant changes.

- 2026-09-07: WO-039 makes project permissions, hooks, role skills in `.claude/`
  and `.agents/`, and the marked `CLAUDE.md` residue compiler output. The floor
  keeps the locked source boundary and replaces the mandatory whole-guide read
  with role skill dispatch. `harness check` owns generated bytes; the config
  authority and unchanged personal posture are recorded in ADR-0005's amendment.
  No user-scope settings changed.

- 2026-08-30: added `.claude/settings.json` with `autoMemoryEnabled: false` —
  DotLn builds its own external memory; no ambient layer meanwhile.
- 2026-08-31: CLAUDE.md — added the destructive-git rule for work-order
  worktrees (nothing is committed until final review; intake is single-copy).
  Verifier documentation correction during the WO-003 verification window; the
  executable guard is specified for the repair pass.
- 2026-08-31: CLAUDE.md — §Start here now resolves a bare `resume:` phrase via
  the execution guide's §Operator resume phrases (commit c339aef, executor
  dispatch wiring). Logged retroactively at final review (FINAL-001); the change
  itself shipped without its config-log line.
- 2026-09-01: the repository-wide Prettier pass normalized CLAUDE.md layout;
  instruction semantics did not change.
- 2026-09-01: CLAUDE.md — §Start here now treats `ideation:` as a full durable
  pipeline dispatch by default, with an explicit capture-only exception.
- 2026-09-02: CLAUDE.md — clarified direct operator-authored public drafts and
  modeled Clean Room as a composable active whose employer/secret floor cannot
  be removed by source-treatment or assurance supports. This changes handling
  precision, not the repository's safety boundary.
- 2026-09-01: local Claude settings — enabled fail-closed sandboxing, pinned
  sandboxed Bash to default regular permissions, disabled unsandboxed fallback,
  and denied SSH credential reads/writes plus direct SSH/SCP/SFTP commands. This
  is a personal-machine setting, not repository enforcement; the sanitized
  baseline and rollback are in `docs/AI-HARNESS-SECURITY.md`.
- 2026-09-01: local Claude settings — the operator later enabled sandboxed-Bash
  auto-allow after default permissions produced an untenable parallel-subagent
  approval stream. Fail-closed startup, disabled unsandboxed fallback, and the
  SSH protections remain; ADR-0004 and the sanitized runbook record the tradeoff
  and observed local-rule drift without changing settings.
- 2026-09-01: local Claude settings repair — the operator's mid-verification
  change created the initial moving-state/documentation mismatch and was fully
  disclosed in VER-001. The verifier correctly left personal settings unchanged,
  but the repair agent then wrongly retained the executor's persisted
  `defaultMode: "default"` and marked the repair complete even though new
  sessions still opened in Manual. Under the operator's explicit correction,
  user settings now persist `acceptEdits`, keep sandbox auto-allow enabled, fail
  closed, prohibit unsandboxed retry, retain all credential/SSH denials, and the
  eleven accidental checkout-local Bash grants were removed. ADR-0005 records
  the correction without rewriting the earlier evidence. Targeted readback and a
  fresh unoverridden Claude process then confirmed the full posture and an
  `accept edits on` startup indicator; `claude doctor` found no invalid-setting
  warning.
- 2026-09-05: CLAUDE.md — §Start here names the `planning:` prefix, resolved by
  the execution guide's new §Operator-opened planning pass. Documentation of an
  existing procedure; no safety boundary moves.
- 2026-09-11: WO-043 VER-002 repair restores the locked floor's baseline wording
  and puts the session-prefix contract in all generated role targets. Generated
  release-close wording is compacted within its existing context budget;
  helper behavior, publication controls and user settings are unchanged (D014).
- 2026-09-25: this index gains the rows the 5S inventory found missing
  (docs/proposals/, docs/planning/entropy-reviews/ and archive/,
  docs/lineage/remining/ and decisions-index.md). The off-ramps planning pass
  records why in docs/planning/passes/off-ramps-5s-entropy-2026-09-25.md §7.
