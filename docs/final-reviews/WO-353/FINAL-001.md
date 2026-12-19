# FINAL-001 — WO-353 passes

**Why:** No ground of [how work runs §3](../../product/14-how-work-runs.md#3-what-ends-an-order) returns the order: its 35 listed rows pass again at this code identity, and the emitted hook gives the stated answer in 81 further rows.

## Criteria

| Criterion | Judgment | What was run or read, and what it showed |
| --- | --- | --- |
| 1 | Met | `scripts/test-worktree.sh` passes and its recorded `gh pr create` holds `--title :bug: A drive starts off main`; the 3 finished-publication cases pass for rows 2 to 5. |
| 2 | Met | The plan-publish and update-publish cases pass: each recorded `gh pr create` holds its body's heading as the title, and a pass with no body is refused by its path. |
| 3 | Met | `scripts/test-resume.sh --fixtures-only` passes with its whole-line check of the command; rows 2 to 5 pass in `target-worktree`'s finished-publication cases, and row 6 in the drive's 8 cases. |
| 4 | Met | The harness case that holds the 9 rows passes, and the kept probe gets `allow` with the bare command for 20 further altered forms, each with the call's other fields kept. |
| 5 | Met | The same harness case holds the 8 rows and passes, and 61 further altered forms in the kept probe get no changed command. |
| 6 | Met | None of the 14 emitted roots holds `then end the turn`, and the 2 reviewer and 2 planner roots each hold their finished command and the shared sentence once. |
| 7 | Met | Product 07, `docs/KIT.md`, `docs/OPERATOR.md` and `docs/PLAYBOOK.md` hold the finished commands, and the decisions index lists D001 to D017 once each after `npm run meta`. |
| 8 | Met | The complete review run recorded at 2026-12-19 05:12 UTC passed at this code identity, `git diff --check` is clean, and `npm run test:docs` judges the final tree. |

## Findings

**F1 — follow-up, escape.** The hook's advice for a publish that it leaves as written can name a command without the order ([D014](../../evidence/WO-353/decisions.md#wo-353-d014)). The input is `node scripts/worktree.mjs publish > out.txt WO-999`, a redirect between the helper's words. The advice ends with `node scripts/worktree.mjs publish`, which the helper refuses before any effect. The advice names the helper with every word it was given, or no command. Reproduction: [altered-publication-advice.mjs](../../evidence/WO-353/altered-publication-advice.mjs).

**F2 — follow-up, escape.** A Copilot CLI session gets no advice for a publish or a dispatched release close inside a pipe ([D015](../../evidence/WO-353/decisions.md#wo-353-d015)). The input is the order's publish with `| tail -20` added, in a session with `COPILOT_PROJECT_DIR` set. The hook answers nothing, where `main` advised any harness to run the plain spelling. The session is told that the command did not run as written, and is given the bare command. Reproduction: [altered-publication-advice.mjs](../../evidence/WO-353/altered-publication-advice.mjs).

**F3 — follow-up, new-scope.** The `host-scratchpad` grant refuses the scratchpad that Claude Code 2.1.353 prints ([D016](../../evidence/WO-353/decisions.md#wo-353-d016--the-host-scratchpad-grant-refused-a-write-of-the-final-review)). The input is this review's first scratch write, into `<tmp>/claude-<uid>/s/<number>/scratchpad`. The outside-write hook refused it with `DOTLN_HARNESS_REFUSED` as a write outside the project (WO-144). The grant admits the scratchpad that the host prints for the session. Reproduction: None.

**F4 — follow-up, new-scope.** This order's handoff, verification and decisions D001 to D015 stand outside the forms of product 15 ([D017](../../evidence/WO-353/decisions.md#wo-353-d017--the-handoff-the-verification-and-14-decisions-of-this-order-depart-from-their-forms)). The input is `docs/evidence/WO-353/README.md`, `VER-001.md` and `decisions.md`, each read against its form. The handoff holds 2 parts where its form has 8, VER-001 says I before a verb in 25 lines, and 12 decision texts exceed 200 characters. Each record holds the parts of its form and no others. Reproduction: None.

## What I tried to break

- A chain of `tail`, `head` and `cut` with a redirect on the last, `1>&2`, `>&-` and `tail -f` after the publish. The hook answers each with the bare command and keeps `timeout`, `run_in_background` and `description`.
- `>|`, a trailing `;`, a variable or a glob in a printer's argument, a brace group, a function, `xargs` and `sudo`. No changed command comes back for any of them.
- A line continuation, a carriage return and a non-breaking space before the pipe. No changed command comes back, and the call stays with the host.
- `time`, `exec`, `!`, a subshell, a brace group, a redirect or a pipe before the helper. No changed command comes back.
- A quoted script, `./scripts`, a doubled space, a third flag pair, a repeated flag and a double-quoted `$5` title. No changed command comes back; a single-quoted `$5` title keeps its words.
- `cd .`, `cd ./` and `cd scripts/..` before the publish, then `cd -P .`, `cd "$PWD"`, two `cd`s and `cd . ;`. The first 3 give the bare command, and the other 4 give no changed command and no shown advice.
- A session with no order, a status naming another order, the phase `final-reviewing`, and a tool `cwd` elsewhere. No changed command comes back; an executor's session of the same order gets the bare one.
- A target's publish with no flags at `active`, `ready-to-verify`, `final-reviewing`, `repairing` and a failed `closed`. None gives a changed command; `verified` and `closed` after a pass give the bare one.
- The `--confirm-terms` retry once, twice, malformed and mid-command, from main's script and the order worktree's. Only the retry once at the end and main's script give the bare command.
- `main` fetched again before the gate, origin's tags read for `v1.17.0`, and `release prepare` run twice. `main` stands at `ba18ac451`, the branch's base; origin holds no such tag, and the target stays v1.17.0.

## Duties

| Duty | Done | Evidence, or the reason |
| --- | --- | --- |
| 1 | Done | `npm run worktree -- integrate WO-353` took in nothing: the branch stands on `main` at `ba18ac451`. |
| 2 | Done | Of VER-001's 8 unread items, 1, 5 and 8 were run, 6 and 7 read further, and 2, 3 and 4 stay under Unread. |
| 3 | Done | `v1.17.0` is on no tag of origin, `release prepare` keeps it, and the upgrade steps hold the order's 3 duties. |
| 4 | Done | No judgment of this order failed, so no blocking finding exists; the 3 follow-up cases were run and still stand. |
| 5 | Done | The diffs of product 07, `docs/KIT.md`, `docs/PLAYBOOK.md` and `README.md` replace passages and add no dated account. |
| 6 | Done | The row recorded at 2026-12-19 05:12 UTC stands at code identity `7604d3d795de`, which this review did not move. |
| 7 | Done | 4 follow-ups hold register ids and the trial holds `WO-353-D004`; [PR.md](PR.md) says what reopens each. |

## Unread

- Auto mode and `autoMode.classifyAllShell`, which this review may not set. The host could decline the returned command, or judge it again and ask.
- Copilot CLI's handling of a hook's `updatedInput` and `systemMessage`. A Copilot session could run an altered publish as written, with no advice.
- A live Claude Code session at this code identity; the 1 on record is the executor's. A later host could apply `updatedInput` in another way.
- The traces and file lists of the 9 worker reports, beyond every finding line. A reviewer could have met a case that its round's decision does not record.
- 11 of the 12 emitted hooks, the manifest, the console fixtures and the WO-276 rule table, line by line. A generated file could hold a line that its check does not compare.
- The suites other than `worktree` and `resume`, as whole suites. A case outside the listed rows could fail when it runs alone.
- An owner's second PreToolUse hook beside the kit's. It sees the command as the session wrote it and could refuse the altered spelling.
- `update --publish` on a merge whose starter revision is ambiguous. The bare command refuses there until `--from` names the revision, as its refusal says.
- The order's count of 30 altered publishes in 56 runs. It rests on this machine's transcripts, and a recount could differ.

## Gates and cost

| Gate or counter | What was used |
| --- | --- |
| Complete review run | The row recorded at 2026-12-19T05:12:11.939Z at code identity `7604d3d795de`, which took 1 h 14 min; this review started none. |
| Document gate | `npm run test:docs` runs once after this report's last edit, and the completion consumes its row. |
| Probes | Each ran alone under `node scripts/harness.mjs bounded`; `scripts/test-resume.sh --fixtures-only` took 9 min 48 s and `scripts/test-worktree.sh` 2 min 5 s. |
| Terms screen | `node scripts/terms.mjs branch` screened the changed files and found 0 refuse-mode and 0 context-mode lines. |
| Tokens | 108,556 at entry and 59,636,946 at handoff, from `claude-transcript-message-usage` at dispatch scope. |
| Time | 0 h 48 min from the dispatch at 14:46 UTC to the handoff reading at 15:34 UTC on 2026-12-19. |
| Workers | 0 of 20: no worker ran, and no complete run of the 3 allowed was started. |
