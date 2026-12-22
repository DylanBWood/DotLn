# FINAL-001 — WO-351 passes

**Why**

The integrated code is the code VER-001 judged, every row of criteria 1 and 2 passes in the reviewer's own runs, and the live forge returns a Release body as the kit writes it.

## Criteria

| Criterion | Judgment | Evidence |
| --- | --- | --- |
| 1 | Met | The 7 cases pass alone at this tree, each of the 11 rows has its assertion, and both release-close cases hand the note to the starter's tag and Release. |
| 2 | Met | The guide case passes alone, and `docs/KIT.md` holds the three fragments at lines 4258, 4259 and 4587, in the two blocks the rows name. |
| 3 | Met | The guide, the operator page and product 07 read as replacements that link their decisions, and the index lists WO-351-D001 to D014. |
| 4 | Met | The complete review row of 2026-12-22T01:52:31Z stands at `cdc90c284e79`, `git diff --check` is clean, and the document gate runs once this report is written. |

## Findings

**F1 · Follow-up · New scope**

The outside-write hook refuses a write into the scratchpad that Claude Code 2.1.354 prints for the session.
The review's first redirect went to a file under that scratchpad, which the reviewer's host-scratchpad grant names.
The hook answered `DOTLN_HARNESS_REFUSED` as an outside-project write, and the same write into DotLn session scratch was admitted.
The grant should admit the scratchpad the host prints, which WO-342-D029 asks for and WO-348 is to repair.
[D014](../../evidence/WO-351/decisions.md#wo-351-d014--the-scratchpad-claude-code-21354-prints-is-still-refused) records it, and section 7 of [the probes](../../evidence/WO-351/final-review-probes.txt) holds the refusal.

The finding is new scope: the fault is in no line this order changes, and no instruction of the verification covers it.
The review found no defect in the change.
VER-001's F1 stays a follow-up under [D010](../../evidence/WO-351/decisions.md#wo-351-d010--a-resumed-worker-can-show-a-negative-elapsed-time).

## What I tried to break

| Tried | What it showed |
| --- | --- |
| `npm run worktree -- integrate WO-351` at the review's entry. | It took in nothing: HEAD, `main` and `origin/main` are `68bba9d7f`, and origin holds no v1.18.1 tag. |
| Read the live v1.18.0 Release bodies of core and the starter against what a retry expects. | Both are equal byte for byte: 108 lines for core, and the starter's one sentence with its newline. |
| Ran the guide's two lines in a clone of the published starter made with `--no-tags`. | 71 refs landed under `refs/upstream-releases/`, no tag was added, and v1.18.0's message printed. |
| Launched one worker, let it end and resumed it by message on Claude Code 2.1.354. | It read as running where `main`'s build read completed, and its own notice ended it after 6,255 ms. |
| Replayed 3 recorded session journals through `main`'s build and the candidate's. | 20 tasks and 1,524 open-task checks read the same in both. |
| Ran the criterion cases, both release-close cases and round 3's two cases, each alone. | 8 of 8, 1 of 1, `starter_refresh`, `stale_compiler` and 2 of 2 pass at this tree. |
| Read the four calls of the starter refresh for a route that hands over no note. | Only the two dry runs pass none, and the guard exempts a dry run. |
| Compared the 13 generated hook files and the harness manifest with `main`. | Only the snapshot's path and the hashes of `harness-host.js` and `observed-facts.js` differ. |
| Called `sessionHostIdentity` from a command of this session. | It returned the host's process id with its birth time, not the command's or its shell's. |
| Read the rendered upgrade item as an owner reads it from a tag in a terminal. | It is plain text: the renderer escapes none of its characters. |

## Duties

| Duty | Result |
| --- | --- |
| 1 | Done. Integration took in nothing at `68bba9d7f`, so no two sides meet and each claim carries its evidence forward. |
| 2 | Done but for Copilot. The forge's bodies and a Claude Code resume were read live, and the release text is written. |
| 3 | Done. v1.18.1 stands on the heading, README and operator page; the notes and the guide's steps were read and run. |
| 4 | None exists. VER-001 lists one follow-up, and the two cases for round 3's blocker pass alone. |
| 5 | Done. The guide's 4 passages, the operator page's step 5 and product 07's 2 passages hold no dated account. |
| 6 | Done. The row of 2026-12-22T01:52:31Z stands at `cdc90c284e79`, the identity after integration and this review. |
| 7 | Done. WO-351-D010 is the one open follow-up, and 3 touched rows are deferred again under WO-351-D013. |

## Unread

| What | What could be wrong |
| --- | --- |
| A release close with a note against the live starter; v1.18.1's own close is the first. | A fault there leaves a wrong or missing note on a starter tag that is never rewritten. |
| A resumed worker on Copilot, or on any host that exports no process id. | There a turn's end can still remove a prepared review's input, as on `main` (WO-351-D009). |
| An update's publish with every starter tag under `refs/upstream-releases/` was read in code and not run. | Its verdict and its 2.5 s of added time rest on WO-351-D004's one measurement with 71 tags. |
| `npm run worker -- review --prepare` in a live session; only the owner function was called live. | A prepared input could get another owner than the suite's case shows and go at a turn's end. |
| The ladder's 9 review reports, which VER-001 read against WO-351-D006 to D009. | A finding the executor judged wrongly would pass unseen by this review. |

## Gates and cost

The passing `npm test -- --review --keep-going` row of 2026-12-22T01:52:31Z covers 121 tasks at `cdc90c284e79` and took 1 h 16 min.
The review changed no code, so no complete run was owed.
The document gate runs after this report, and its row binds this tree.
The verified base and the integrated base are both `68bba9d7f`, and no path was resolved.

The claude-transcript-message-usage dispatch counter went from 245,754 tokens at 03:23:51Z to 43,661,956 at 03:57:00Z on 2026-12-22, over 0 h 33 min including probes and waits.
One `default` worker was launched and re-tasked once, 2 of 20 uses.
Dollar cost is unavailable.
The session ran at max effort against the order's high recommendation.

**Actor attestation:** {"harness":"claude-code","harnessVersion":"2.1.354","model":"claude-fable-5-2","effort":"max","source":"claude-session-readback"}
