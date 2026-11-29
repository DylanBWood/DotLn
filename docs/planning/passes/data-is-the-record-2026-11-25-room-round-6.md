# The room, round 6: each seat drafts one workstream

A record of [the planning pass of 2026-11-25](data-is-the-record-2026-11-25.md), whose room met again on 2026-11-28. It holds the chair's brief for the round in full and what each seat returned in its own summary. The seats' whole papers are kept in the ignored planning lane, as [the pass document](data-is-the-record-2026-11-25.md#the-room) says. A path that begins `r5-` to `r9-` or `final-` names a paper of the room in that lane, `<main checkout>` is the repository's primary checkout and `<worktree of WO-288>` is that order's.

## The chair's brief

**The room, round 6: each seat drafts one workstream in full**

All four round-5 papers are in, and the chair's. They are beside this file as `r5-fable.md`, `r5-opus.md`, `r5-astra.md`, `r5-sol.md` and `r5-chair.md`. Read the other seats' papers before you draft: your draft is attacked by all three in round 7.

The rules of work of round 5 hold: read-only for both checkouts, no test-runner gate, nothing under `docs/control/local/` or `docs/intake/`, no agents, cite `path:line`, label inference.

### Where the room stands

**Agreed by all four.** The plan of 2026-11-25 was wrong in structure: the queue must be written against `main`, an overlap in files is an integration instruction and not a dependency, and no typed dependency on WO-288's close survives. WO-288 is held in the sequence now and gets one bounded attempt on the owner's authorization; nothing waits on it. Item 8 of the direction is replaced. A signature names the digest of the text the seat read. Failed verifications and failed final reviews are counted together, and `held` becomes a state the lifecycle records. A planning dispatch can record the owner's acceptance of a bound. A pass ends as a record that refuses a deferred item.

**Facts the chair settled at the source.**

1. The planted control of item 2 is not in the worktree. `controlLimits` occurs in one place, the prose of WO-288-D332 (`wt:docs/evidence/WO-288/decisions.md:12950`), which calls it "a separate in-memory mutation". Opus and Fable are right. Item 2 needs a control kept as a program; Astra and Sol, who signed it, answer in round 7.
2. An order is started by a command the owner runs from clean `main` (`npm run worktree -- start WO-NNN <path>`, `docs/KIT.md:386-402`), then three phrases, each in a fresh session in the new worktree. `resume: next` in `main` starts nothing (`scripts/resume.mjs:3450`). The first page of the pass document says otherwise and is wrong. Each order costs the owner one command, three phrases, a merge and a release-close phrase.
3. `worktree start` reads the order from `main` after fast-forwarding to `origin/main` (`scripts/worktree.mjs:1454-1455`), so nothing a planning pass files can start before the planning pull request is merged.
4. No drive has ever run in this repository (`docs/control/local/drives/` does not exist), and `node scripts/drive.mjs status WO-288` run in `main` fails on that worktree's configuration key, while `status WO-287` answers.

**Clause tally.** Item 2: Sol and Astra sign, Opus and Fable block (see fact 1). Item 5: three sign, Opus asks for "one run and again on a second run made immediately after it, each with no gate, worker or other program running". Item 8: four blocks, four replacements. Opus adds an integration sentence for a time limit merged to `main` before WO-288's final review, and Fable a wider integration paragraph.

### What the artifact is

The owner asked what the artifacts are. The chair answered, and it binds this round: one pull request, merged once, holding

1. **the architecture**, one plain standing document of a few pages: which records programs read (each with its contract, writer and validator) and what stays prose; what a criterion is and what ends an order; how the queue runs without him between merges; and
2. **the queue**: every open order in its final text, a new order for each step the architecture needs, one sequence.

The plan is in force at his merge. Each change names how it is reversed. He edits before merging what he disagrees with. Nothing is "proposed for his confirmation" item by item.

### One numbering and shared names

The design base is `main` at `77b5fc11e`. An order records the commit its controls were checked at (`judgedBase`) and, at activation, the commit it starts from (`resolvedBase`).

| Number | Subject | Workstream |
| --- | --- | --- |
| WO-293 (rewritten) | Termination: one count of failed judgments, the `held` state and the `WorkOrderHeld` event, the second-judgment re-cut. Supersedes WO-296 | C |
| WO-295 (rewritten) | Proof before filing: the criterion fields, the filing lint, the independent prediction | C |
| WO-299 | The console document cases start one index and no planning check (the port of Part E's test side), on its trigger | D |
| WO-300 | A worker's result is one whole validated record: `ReviewResult` v2 | B |
| WO-301 | A handoff and a judgment are records given to the command: `PhaseResult` v1 | C |
| WO-302 | An order's contract is one validated record: `OrderContract` v1 | B |
| WO-304 | A planning pass ends as a record: `PlanningPass` v1, its obligations, its acceptance of a bound, a close that refuses a deferred item | E with F |
| WO-305, WO-306 | A drive starts a filed order and carries the queue to each pull request; the owner's grant: `ExecutionGrant` v1 | E with F |
| WO-307 | A read of gate evidence starts nothing | E with F |
| WO-308 to WO-312 | The later records moves (planning inputs, decisions, publication, product facts, the emit manifest), if the room files them | B |
| WO-289, WO-290, WO-292 | Re-cut against `main` | D |
| WO-288, WO-291, WO-294, WO-297, WO-298 | The direction with its replaced clauses; amendments that remove waiting on WO-288 | D |

A drafter who needs another number takes the next free one above WO-312 and says so.

### Assignments

- **B, what programs read: Astra.** The census (every reader in the non-test sources that takes a fact for a decision, by file and function, with the record that replaces it or the reason it stays); WO-300 and WO-302 in full; the later moves.
- **C, termination and criteria: Opus.** WO-301, WO-293 and WO-295 in full, with the transition table for attended, driven and already-active orders.
- **D, the queue: Fable.** The direction for WO-288 as one final text with the three clauses and the integration paragraph settled; every open order's fate; WO-289, WO-290 and WO-292 re-cut against `main` in full; WO-299; the amendments to the four orders this pass touched; one sequence; the removal ledger.
- **E with F, the line and the process: Sol.** WO-304 to WO-307 in full; the owner's short list, each item with its default, when it takes effect and how he reverses it; what a pass may do alone.

The chair writes the architecture document and the first page from your four drafts, and puts them to you in round 8.

### Forks you must settle in your draft

State your choice, your evidence and the strongest objection to it. The other three attack it.

1. **How much of B is filed in full.** Fable and Opus: three moves in full and one row with its starting observation for each later kind, because thirty orders nobody starts for two months drift from their base. Sol and Astra: every move as an order. The chair told the owner each step gets an order. The chair's lean: file every move, keep each small, and let the base check at activation (WO-291's `resolvedBase`, WO-295's controls re-run where the base moved) answer the drift. Astra decides in the draft and defends it.
2. **The order contract's home.** A file beside the order (Sol, Astra) or one block inside it between exact markers (Fable, Opus; the plan's section 5).
3. **Who predicts a criterion's outcome before filing.** The refuter (the plan; Sol, Astra) or the criteria read, which has the code (Fable).
4. **WO-290.** Re-cut and run after WO-289 (Fable), or held for one recurrence (Sol, Astra).
5. **When WO-298 becomes eligible.** After WO-297 without condition (Sol, Astra) or on a written condition (Fable, Opus).
6. **A daily figure.** It informs and ends nothing (Fable, Sol), or an owner setting chooses between informing and holding at a checkpoint (Astra).
7. **The grant.** A typed record the owner writes once (Sol, Astra, Opus) or the `drive:` phrase with named orders and an end time, recorded against his message (Fable). And whether a granted drive may start an order from a judged planning snapshot before the planning merge (Astra).
8. **Retired or parked.** WO-096 and WO-244.

### What a draft contains

1. **The architecture section for your workstream**, at most 900 words, plain, written for the owner: what exists today (with the file and function), what replaces it, what is removed, what stays and why.
2. **Each order of your workstream in full**, in the kit's order format as WO-297 and WO-298 carry it on this branch: header fields, Objective, Observed gap at `77b5fc11e`, Design with Rejected, Execution plan, Deliverables, Acceptance criteria as Given/Then tables each with its control, Preflight, Evidence gate, Write-back duty, Known issues with what reopens each, Non-goals, Operator-review assumptions. About ten criteria at most; one design and one releasable outcome an order. An order does not repeat the rule on what returns it: it names the architecture document's section.
3. **For every control, how you know.** Mark each "checked at the base" with the command or the `path:line` that shows it, or "the executor's first step" where only a new case can show it. Name no file, function, case or fixture you have not opened.
4. **Your forks**, as above.
5. **What your draft needs from the other three workstreams**, by name.

Claude seats write into the directory the chair's message names: one file for the section and forks, one file for each order. Codex seats return one Markdown message in which each file starts with a line `<<<FILE: name.md>>>`.

Take the time the work needs. There is no cap on rounds or budget, and the owner will not return until the room is done.

## What each seat returned

| Seat | Workstream | Files | Words |
| --- | --- | --- | --- |
| GPT-6.2 Astra | B, what programs read | 10 | 14,919 |
| Claude Opus 5.5 | C, termination and criteria | 4 | 13,863 |
| Claude Fable 5.2 | D, the queue | 7 | 23,078 |
| GPT-6.2 Sol | E with F, the line and the process | 5 | 10,430 |

The drafts named 37 orders between them once the splits of round 8 were counted. The filed ones are under `docs/work-orders/` in their final text, and the 23 that were not filed are in [the pass's archive](archive/data-is-the-record-2026-11-25/README.md).
