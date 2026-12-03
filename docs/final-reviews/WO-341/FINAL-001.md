# FINAL-001 — WO-341 final review

**Verdict:** pass. Criteria 2 and 3 are met. Criterion 1 stays recorded
defective, as a contradiction with a non-goal, on this review's own trace of
the files each hook opens. The review adds no finding. Integration took in
nothing and the release surfaces hold v1.9.2.

**Subject:** the `wo-341` working tree on base
`af8b6cada48bece358b0406a036399a12f742e68`, at code identity
`ca33e858ce25cdaa286313774725ba2387308eda028669ec46653665a864e888`, the
identity [VER-001](../../verifications/WO-341/VER-001.md) judged. The
verification sequence is VER-001 alone, a pass. The order is
[WO-341](../../work-orders/WO-341-a-prompt-reads-no-gate-evidence-older-than-its-session.md).

**Actor attestation:** {"harness":"claude-code","harnessVersion":"2.1.335","model":"claude-fable-5-2","effort":"max","source":"claude-session-readback"}

**Process cost:** entry 99,908 tokens; handoff 25,236,706 tokens; source claude-transcript-message-usage

The entry figure was read at 2026-12-03T16:01:33.699Z and the handoff figure at
2026-12-03T16:26:58.069Z, both for this dispatch. The handoff figure leaves out
the document gate, the result and the publication that follow this report. The
session launched no worker. At the handoff reading it had used 0 h 25 min of
its bound of 8 h 0 min and none of the three complete runs the bound allows.

## Criteria

**Criterion 1:** unmet, defective (contradiction) by 4. Its thirteen rows pass,
and its first sentence, that a turn's end opens only the gate files written
since the session's bound, cannot hold of a dispatched Stop while the non-goal
on `readGateChecks` and its other callers stands. The evidence below is this
review's own, taken on 2026-12-03 at the subject's identity.

- **The rows pass.** The order's fifteen cases, run alone in this worktree
  under the bounded wrapper, passed 15 of 15 in 16,884 ms.
- **A dispatched Stop opens files written before its bound.** I traced the
  installed hooks in a scratch clone of this worktree, made without its Git
  link, intake and local control state. One case used the order's own
  `sessionGateFixture`. A module preloaded into every Node process of the run
  wrapped `fs.readFileSync` and logged each read of a gate file with the file's
  modification time and the calling functions. The run, at
  2026-12-03T16:11:15Z under the bounded wrapper, passed in 6,107 ms. In a
  dispatched session over 300 rows that `recordGateChecks` wrote (a hot index
  of 256 rows and 16 archive files, their times set an hour before the
  dispatch), the prompt opened no gate file and printed
  `Gate durations: unknown (no-session-gate-row).` The Stop printed the same
  line and opened every one of those files: the hot index twice and each
  archive file once through `findGateCheck`, called from
  `harnessFeedbackFacts`, and the hot index and each archive file once through
  `dispatchStanding`. No read came from `observedFacts`. After the session's
  own gate, the prompt read only the two files written since the bound,
  through `readGateChecksSince`, and printed that gate's line. The Stop
  printed it too, and still opened the 15 older archive files through each of
  the two readers.
- **Bounding those readers would lose evidence `main` uses.** In this worktree
  at 2026-12-03T16:09:01Z this session's bound was 2026-12-03T16:01:24.450Z
  and the hot index had last been written at 2026-12-03T14:49:26.072Z.
  `findGateCheck` returned the passing complete review row recorded
  2026-12-03T09:23:39.484Z at the subject's identity, which is the row this
  review's completion consumes. `readGateChecksSince` at the bound returned no
  row. `dispatchStanding` counts runs from the phase's dispatch, which a
  second dispatch of the same phase places before the session
  (`scripts/lib/dispatch-bound.mjs`, read in source).

The sentence is therefore false of the candidate on a record the kit's writers
wrote, and no candidate can make it true while those readers stay as the
non-goal keeps them. That is the class the record names. A `met` line would
state the sentence holds, which the trace contradicts. A fail would return an
order for code it neither adds nor alters, which is no ground of its own
return rules. Both are rejected in
[WO-341-D008](../../evidence/WO-341/decisions.md#wo-341-d008), and the readers
are follow-up FUP-04959ccf4eefeac9.

**Criterion 2:** met. The write-back is one bullet in the Discipline section of
`docs/product/07-execution-guide.md`, "Gate durations at a prompt or Stop",
beside the bullet WO-335 added. I checked each of its sentences against the
source and the trace: the bound's three sources (`hookObservationScope`,
`packages/skeleton/src/harness-host.ts:1740`), the two-second allowance and
the check of each row's recorded time (`readGateChecksSince` and
`observedFacts`), the damaged eligible file (row 7's case) and the dispatched
Stop's use of earlier evidence (the trace above).
`docs/evidence/WO-341/decisions.md` holds D001 to D007, with the base controls
and six fault observations, and D008 for this review. `npm run meta`
regenerated `docs/lineage/decisions-index.md` at this review, and it lists
all eight.

**Criterion 3:** met. `npm test` and `npm test -- --review` stand on one row,
the complete review run recorded 2026-12-03T09:23:39.484Z at the subject's
identity: executed, exit 0, 0 h 48 min. I read that row from the gate record
through `findGateCheck`, and no source file has changed since. `npm run
test:docs` passed on the verified tree, on the verification's row recorded
2026-12-03T14:49:13.405Z. The reviewed tree adds this review's documents. Its
document gate runs after this report is written, and the result command
refuses a pass without that gate's passing row for the exact tree. `git diff
--check` was clean when this report was written.

## Integration and release surfaces

`npm run worktree -- integrate WO-341` took in nothing. The worktree's `HEAD`,
`main` and `origin/main` were all `af8b6cada48bece358b0406a036399a12f742e68`,
so there is one base, no resolved path and no claim of the verification to
carry across.

`npm run release -- prepare`, reading origin's tags, left v1.9.2 current. The
order's heading, the front page and the commands page carry it. The skeleton
package is at 0.99.1 and the console package's pin follows
([WO-341-D005](../../evidence/WO-341/decisions.md#wo-341-d005)). Preparation
wrote the criterion line and the process table into [the pull-request
body](PR.md). [The release notes](RELEASE-NOTES.md) hold the five sections.

## What the verification named as unread

| Item | This review |
| --- | --- |
| A root with no gate record | Probed in the traced run. A dispatched session's prompt and Stop both printed the no-session-gate-row line and opened no gate file. |
| The path D003 introduced | Probed at the subject in the traced run: a dispatched Stop over old damaged files delivered the facts line, named the pending check with `application evidence unavailable`, printed the parser's error on its `dispatch standing: unavailable` line and journaled `completionReady: false`. D003's reopening condition is not met. At the base, read in source and not run, the same throw left the handler and one `runtime-unavailable` advisory took the place of the message. |
| A second dispatch in one session | Read in source, not run. Each of the three places that assign a session's start keeps a start it already holds (`harness-host.ts:1496`, `5050` and `7755`), so the bound never moves forward: the reader opens more files, never fewer, and keeps the rows `main` kept. |
| A Codex dispatch | Read in source, not run. The session's entry sets its start (`harness-host.ts:5050`) before `recordCodexDispatch` names its order. The facts report a Codex session prints builds its scope through `codexObservationScope` without the bound and reads the whole record as at the base, which the order's last known issue covers. |
| A journal that cannot be read | Read in source, not run. A session with no dispatch carries no order, and no writer stamps a row with a null order: the test runner writes the order's identifier or leaves the field out, and the other writers set none. Such a session prints no gate row at any bound, so none can be dropped. |
| A file system that takes file times from another clock | Not probed. None was available to this review either. |
| The base's dispatched Stop, the host's delivery of a typed message, the day's-use line | Not measured. |

The traced run also repeated VER-001's probe D on its fixture record: a
session with no dispatch opened no gate file at its prompt or its Stop.

The reader's invariant rests on the writers, which I read. The test runner,
the completion's whitespace row, the target gate and the hook's required
checks each stamp a row's `recordedAt` before `recordGateChecks` writes the
file. The close's copy of a worktree's rows into `main`'s record writes rows
older than its files, never newer.

## Standing document

The changed standing passage is the kit guide's new bullet. It states what the
hooks do now, holds no dated account, reads as one passage with its neighbours
and links its two decisions with the title the kit guide's links into core
evidence carry. It passes. Its phrase "from the dispatch start onward" means
the session's first dispatch where a session is dispatched twice, by the
source reading in the table. That is the base's behavior, the phrase is exact
for a session with one dispatch, and a session dispatched twice is still shown
its own gates, so I judge it no defect and leave the sentence.

## Follow-ups

`npm run plan -- followups --touching` listed 14 pending rows. Two are
disposed.

- FUP-04959ccf4eefeac9 (WO-341-D004) is the seam this change opened. It is
  open for the next planning pass, with this review's reproduction.
- FUP-387396da66627b3f waited on a command of the kit shown slow by this read.
  That happened for one reader, the dispatched Stop, which FUP-04959ccf4eefeac9
  carries. The row is deferred again for the other readers, with its condition
  narrowed to commands other than the Stop hook.

The other twelve name a path this change touches and none of their seams, and
stay as they are: FUP-006dca0456304cdc, FUP-0b9d1ba5052aa2b7,
FUP-17ea51254e5a7256, FUP-2d104bb644bc094c, FUP-3285bd4a53c4c3e9,
FUP-770baf2f452c669e, FUP-7b9896d099301d15, FUP-911dc28a35dc4c44,
FUP-b946c5a767a65862, FUP-dc138fc0fac6a3fc, FUP-dfde4050da06d43b and
FUP-e1cc0a62d60b3f2a. Two were close enough to read against the diff.
FUP-0b9d1ba5052aa2b7 waits on the next order that changes the commands page;
here that page changes only in its generated version, from `v1.9.1` to
`v1.9.2`, and in none of the three facts the row is about.
FUP-006dca0456304cdc concerns links into core evidence, and the two this
order adds carry the title.

## Findings

This review found nothing new. The dispatched Stop's reads were found by the
executor's review round and by VER-001, whose F1 they are, and are boarded
as FUP-04959ccf4eefeac9. I reproduced them above and do not list them a second
time, so this review's counts hold only what it found. With no entry there is
no class to judge.

<!-- dotln-findings:start -->
[]
<!-- dotln-findings:end -->

## Instruments, limits and goal

The prompt hook and the Stop hook under review are built from the changed
sources and also served this session: they wrote its journal and printed its
facts. The traced run used valid rows from the kit's own writer and a fixture
record of 300 rows. It shows which files are opened, and it times nothing.
Every figure in milliseconds in this order's evidence belongs to one machine
and one record. This review ran no complete gate, because the passing complete
row stands at the identity and no source file changed.

`node scripts/terms.mjs branch` listed no line, in context mode or in refuse
mode, so I read 0 lines.

The order's goal is that a typed message reaches its session without the
kit's hook holding it for seconds, and that a turn ends without that wait. The
outcome matches for prompts and for the turn end of a session with no
dispatch. It does not match for a dispatched session's turn end, which VER-001
timed at a median of 4,192 ms on this repository's record. That gap is the
defect record at ordinal 4 and the open follow-up. This review set out to
judge the integration, the release surfaces and what the verification left
unread, and that outcome matched.
