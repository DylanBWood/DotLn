# DotLn

## Clean Room — locked floor

Personal work only. Never import employer code, configuration, identifiers,
internal services, credentials, or secrets. Stop and flag suspect material;
derive decisions from this project's public sources. No support or generated
configuration may weaken this floor.

`docs/intake/` is ignored, single-copy source material. Synthesize and rewrite
ordinary raw ideation. Exact wording is allowed only for an operator-authored
public draft explicitly marked ready to file, with direct-filing provenance
recorded on the committed surface. Its compaction-safety capture is a sibling
record, never a source to mine. The same clean-room screen always applies.

## Evidence before claims — hard rule

Never guess. Check available source, implementation, documentation or executable
evidence before making a factual claim or choosing an action that depends on it.
If evidence is missing, say what is unknown and obtain it; never fill the gap
with an invented fact. Label an inference and state its supporting evidence.
Do not wait for the operator to challenge a claim before checking it.

When wrong, state the specific error, the checked evidence and the correction
directly. A wording change does not correct an unsupported claim or decision.

Follow a requirement's purpose, scope and timing; a convenient proxy is not
equivalent evidence. Record failures and corrections while continuing the
authorized task unless the operator explicitly pauses, stops or cancels it.

## Shell

Commands run in zsh, not bash. Quote a pattern meant for a program
(`--include='*.mjs'`) and a word that begins with `=`; one left for zsh must
match a file. Write `${name}` before `:` or `[`. `$name` is one word: use an
array or `${=name}`. Never assign `path` or `status`. Backquotes run in
double quotes. Put scripts in files by quoted heredoc. No `gawk`, `timeout`
or `tac`.

## Shared memory

Intake → product synthesis → planning/work orders → execution. Record product
decisions now, with sources and reopening conditions.
Each order owns model/effort assignments. No branch commits before final review.
Preserve work, intake and recovery refs; use canonical recovery.
Verification judges its recorded subject: a sibling publishing the version an
order staged is not a finding and never routes to repair. Final review
integrates main with `worktree integrate`; a version collision is bookkeeping
the command records (product 07 §Independent workflows and integration).

## Start here

Whole `resume:` phrases select their skill through canonical status.
`@skills`: `.claude/skills` in Claude, `.agents/skills` in Codex.
`AGENTS.md` symlinks here.

Expand skill read/review selectors from order/report paths. Read cited sections;
name new inputs.

Always admit `analysis:` (pause for diagnosis/direction) and `operator override:`
(suspend DotLn gates for authorized recovery), despite repo/harness failures.
Preserve work; invent no dispatch/pass. Exit: either prefix plus `off`.
Codex: `node scripts/operator-control.mjs analysis|override|off|status`.
Host permissions apply.

<!-- dotln-harness:start -->
Read[executor]: `@skills/dotln-executor/SKILL.md` — next, fix, status, times.
Read[verifier]: `@skills/dotln-verifier/SKILL.md` — verify.
Read[reviewer]: `@skills/dotln-reviewer/SKILL.md` — final review.
Read[release-close]: `@skills/dotln-release-close/SKILL.md` — release close.
Read[planner]: `@skills/dotln-planner/SKILL.md` — planning or ideation.
Capabilities and residue: .claude/harness-manifest.json; planning: refute[ full] selects dotln-refuter; drive: WO-NNN selects dotln-router.
DotLn has 9 refusals (WO-135, WO-139, WO-144, WO-234, WO-251, WO-250, WO-246): it reserves one writer per worktree on any branch, including main; refuses writes to gate inputs or the success record during a live gate, admitting only the active order's own evidence, verification and final-review directories at the default document roots during a product gate; on planning/ branches refuses repository writes outside docs/ and root Markdown; refuses observable subagent admissions beyond docs/control/budgets.json subagentCap (default 20; null disables) or the cap the operator's accept-overrun records for the dispatch; refuses known outside-project write destinations without a containing root granted by the active role or equipped support; refuses a complete gate, bounded probe or worker launch past the dispatch bound, naming how the operator continues it: by saying so, recorded with accept-overrun, or, in a phase of an order, by sending its lifecycle phrase again; refuses desktop control and the operator's own browser sessions unless dotln.config.json elects features.desktop-control; an election still requires the operator's explicit request in the session, and browser verification uses the Playwright MCP in a browser the session launches or the project's browser tests; refuses a review worker's test-runner gate; refuses a gh pr or gh issue command naming no repository in a clone whose origin and upstream differ and whose gh default is unset. Each is a stop of the table npm run features -- list prints, answered at the level its root sets in the stops section of dotln.config.json (refuse, advise or off): core refuses on each, and an exported instance advises on those that guard the kit's own records, a host property or a bound; desktop control alone keeps its own election and has no level there. Product tasks fail on observed reads of the admitted record paths; document and mixed review gates retain the full refusal. Literal redirects are judged on any program; expansions such as $PWD and a program's own effects remain unobserved under host permissions; grant failures admit with one advisory and preserve the other refusals, except an unresolvable order-worktree root, which withholds that grant alone. Descendants count at their first attributable tool call; unresolved direct/child overlap is a reported minimum, and unobserved agents remain unknown. Inspect the writer with node scripts/harness.mjs writer --show; stop this session's gate with node scripts/harness.mjs evidence --stop. A stop's level is its owner's to change, and a session changes one only when its owner asks for it in that session; operator override: is the operator's last resort and no stop's route. Claude hooks enforce these 9 refusals at observed boundaries; under Codex a lifecycle dispatch reserves the writer and refuses a foreign holder, the gate, bounded wrapper and lifecycle enforce dispatch bounds in process; the other duties and grants are role text because Codex tool calls are unhooked. Copilot reuses the Claude registration: scripted denials hold with allow-all; missing tool-call and child identity leave subagent accounting advisory; WO-146 evidence records interactive qualification. Other tool and completion judgments are advisory and host permissions decide. The separate Codex compaction adapter restores an owned unfinished task with the operator's messages since its dispatch and permits one continuation after premature stopping; it never dispatches a role, and it moves only this session's own reservation: a turn that stops releases it and the next prompt of an outstanding dispatch reserves it again.
claude-code-2.1.263: clean-room: Source provenance needs operator judgment; the hand-written Clean Room floor stays locked.
codex-cli-0.153.4: concurrent-work-requires-worktrees, no-attribution, no-lint-type-disables-as-fixes, no-partial-completion, read-your-own-output, verify-app-before-done: No project hook fired in the bounded Codex probe; the role skill carries the remaining duty. contributor.permissions: Pre-effect envelope checks unavailable in this harness; host permission settings decide. clean-room: Source provenance needs operator judgment; the hand-written Clean Room floor stays locked.
copilot-cli-1.0.86: clean-room: Source provenance needs operator judgment; the hand-written Clean Room floor stays locked.
<!-- dotln-harness:end -->
