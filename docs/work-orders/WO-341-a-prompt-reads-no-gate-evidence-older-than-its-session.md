# WO-341 — A prompt reads no gate evidence older than its session (version assigned at activation)

**Model:** any capable model. State the model and effort actually run
(07-execution-guide.md §Model-specific notes).
**Effort:** executor high; verifier high; reviewer high.
**Track:** delivery
**Review ladder:** paired
**Release classification:** patch. The facts a session is given at a prompt
and at a turn's end are the same lines as before. What changes is what the
kit opens to print them: a file of the gate record that was last written
before the session's own bound is no longer read. No instruction to a
session changes and no refusal is added. Assigned at activation.
**Cost:** Removal line: removes a read. At `af7ecf073` every prompt and
every turn's end parse the repository's whole gate record to list the gates
of one session. In this checkout on 2026-12-03 that is a hot index of
36,964,037 bytes and 3,381 archive files of 581,150,273 bytes, and 2,964 ms
of a profiled 3,809 ms run of the prompt hook, and a Stop hook that took
between 7,134 and 8,144 ms. Adds one reader with a lower bound, one field
on the scopes the hooks build and fifteen cases. Adds no command, no
record type and no stop.
`packages/skeleton/src/gate-evidence.mjs`,
`packages/skeleton/src/observed-facts.ts` and
`packages/skeleton/src/harness-host.ts` are registered evidence sources:
the editions they stale are re-minted with `npm run sync`. No file of
`FEEDBACK_SOURCE_PATHS` is edited. One complete review run at handoff.
**Nomination provenance:** the operator's messages of 2026-12-03 to the
planning session (ignored capture SHA-256
`2990c71dce54c3615dd23e07fe94cdbe2410061d36a21ef5fd01fa38441692f0`): he
wrote to a session for a quarter of an hour and was not answered, and he
placed nothing in this repository ahead of that
([the pass](../planning/passes/standard-pass-2026-12-03.md#why-he-waited-a-quarter-of-an-hour)).
Clean-room screen: the readings are this repository's source, the planning
session's own transcript and journal, and the host's public reference.
**Depends on:** none.
**Recommended placement:** first. WO-299, on its trigger, also names
`gate-evidence.mjs`; this order adds one exported reader beside
`readGateChecks` and changes no writer of the record.
**Cites (read these sections):** `docs/product/14-how-work-runs.md`,
section 3; `packages/skeleton/src/observed-facts.ts`, `observedFacts`
(lines 156 to 253) and `observationBoundary` (from line 910);
`packages/skeleton/src/gate-evidence.mjs`, `readChecksFile` and
`readGateChecks` (lines 1115 to 1143);
[the recording](../planning/passes/standard-pass-2026-12-03-recording.json),
`operatorMessages`.

**Objective:** A message the operator types reaches its session without the
kit's own hook holding it for seconds, and a turn ends without that wait.
The facts a prompt and a turn's end carry name the gates this session ran,
and to name them the kit opens only the files of the gate record written
since the session's bound.

**Observed gap (dated 2026-12-03 at `main` `af7ecf073`, v1.9.1, Claude Code
2.1.335):**

- `observedFacts` reads the gate record with `readGateChecks(root)` and
  then keeps the rows of the scope's order recorded since the scope began
  (`observed-facts.ts:201-205`). Called with no tree, `readGateChecks`
  parses the hot index and every archive file
  (`gate-evidence.mjs:1122-1143`).
- Its callers in the hooks are the prompt hook (`harness-host.ts:7862`,
  through `observationBoundary`) and the Stop hook, twice (lines 8035 and
  8046). One more caller, at line 9052, builds a scope of its own:
  `pruneCompletedHarnessSession`, which the Stop hook calls at every
  turn's end with no task running (line 8122) and which reads the facts
  for the session's tasks alone.
- The Stop hook was run by the same method, in the same copy, for a
  session that does not exist. Three runs took 8,144, 7,134 and 7,139 ms.
  With a hot index that could not be parsed and carried a time a month
  old, a run took 172 ms, printed that the observation was unavailable,
  and printed `Session prune: retained;` with the parser's error, so the
  prune's own read parses the record as well. How long the host holds a
  message typed while a Stop hook runs was not observed.
- In this checkout the hot index, `docs/control/local/harness/checks.json`,
  holds 256 rows in 36,964,037 bytes. The archive beside it,
  `check-history`, holds 14,965 rows in 3,381 files of 581,150,273 bytes.
  The newest of them all was written on 2026-12-02 at 20:25 UTC, four and
  a half hours before the session below began. Parsing the archive alone
  took 2,101 ms.
- The prompt hook was run on one message of a session that does not exist,
  in a copy of this checkout made without `docs/intake`, under an
  environment that held `PATH`, `HOME`, `TMPDIR` and `CLAUDE_PROJECT_DIR`
  alone. Six runs took between 3,699 and 5,761 ms. In the profile of
  one, 2,964 of 3,809 ms were inside `observedFacts`: the parse, the pass
  that removes duplicates and the collector's work on what they allocate.
  With the hot index removed a run took 4,098 ms, and with a hot index
  that could not be parsed it took 655 ms and printed that the
  observation was unavailable.
- In the planning session of 2026-12-03
  ([the recording](../planning/passes/standard-pass-2026-12-03-recording.json))
  the hook observed 42 of the operator's 44 queued messages within 0.11 s
  of his typing them, and the host stamped the hook's result between 3.2
  and 3.5 s after that. For the dispatch it was 4.4 s. The project's hook
  is the one prompt hook that ran: the user's settings register none, and
  the one plugin enabled registers none.
- Twice in that session a message was typed while a prompt's hook was
  still running: 4.1 s after the dispatch, inside the 4.4 s of its hook,
  and inside the 3.3 s of the hook that ran for a host's notice. Each went
  into the host's queue with no content, and the host delivered each as
  the prompt of a new turn. The second was delivered 1.9 s later. The
  first waited 4 min 23 s, until the host moved the session's long command
  to the background, in its own words so that a message that arrived while
  it was running could reach the session. The 17 messages typed after the
  first were delivered 14 s later still. Ten model requests of the
  session, carrying the results of 15 tool calls begun after the first of
  the 17 was queued, had gone out without them.
- In the 174 transcripts that this machine's DotLn checkouts wrote in the
  last thirty days, the host took 2,135 queued messages in while a turn was
  running, and that first message is the one that waited more than five
  seconds for delivery with others queued behind it. That a message typed
  inside a prompt hook's time is held in this way is an inference from
  those two cases. No page of the host says it.
- One existing case of the hook, run alone in a fixture root, took 1.2 s
  with the fixture's making. No test of the kit meets a gate record of the
  size a used repository has.
- With a day's figure declared in the copy's budgets, the hook's
  `dailyUseLine` added 0.4 s (`dayUse`, over a usage ledger of 627,912
  bytes). This order does not change it.

**Design (scope discipline):**

- **A lower bound, read from the files' own times.** `gate-evidence.mjs`
  gains `readGateChecksSince(root, since)`. It asks the file system when
  the hot index and each archive file were last written, parses those
  written no earlier than two seconds before `since`, the hot index first
  as `readGateChecks` does, and returns their rows through `uniqueChecks`.
  A row is written to a file at or after its `recordedAt`, and a writer
  that moves a row into an archive writes that archive then, so a file
  last written before `since` holds no row recorded at or after it. The
  two seconds are for a file system that rounds a file's time down, which
  some do by as much.
- **The hooks give the bound.** The scope the prompt hook and the Stop
  hook build (`observationScope`, `harness-host.ts:7638`) carries
  `gatesSince`: the scope's `startedAt` where it has one; otherwise the
  `recordedAt` of the session journal's first row; and where the journal
  holds no row, the hook's own time of observation. The hook writes a
  prompt's row after it has built the context
  (`harness-host.ts:8853-8862`), so the first prompt of a session with no
  dispatch finds no row, and a session that has journaled nothing has run
  no gate. The scope that `pruneCompletedHarnessSession` builds for
  itself (line 9052) carries the same bound from the same three sources,
  through one function that both use; it reads no gate row. `observedFacts`
  reads with `readGateChecksSince` where its scope carries `gatesSince`,
  and keeps the rows of the scope's order recorded at or after it. Where
  a scope carries none it reads with `readGateChecks` and filters as
  today.
- **What a session reads does not change** for a record the kit's writers
  wrote. A scope with a `startedAt` keeps the rows it keeps today. A scope
  without one matches only a row whose `workOrder` is null, and the hot
  index holds none: 180 of its rows name an order and 76 carry no such
  field (read on 2026-12-03; the archive was not read for this).
- **Nothing else moves.** The lines the facts print, `readGateChecks`, the
  record's files and their writers stay as they are.
- **What returns this order, and what is read again.** These are the rules of section 3, What ends an order, of `docs/product/14-how-work-runs.md`. The order carries them in its own text until the verifier's and the reviewer's instructions say the same (WO-319). A criterion is met when its named evidence holds at the tree's identity and no ground below applies. The order returns to repair on:
  - a scenario below or a required suite failing at that identity, reproduced alone where possible and under the recorded concurrency and limits where the failure depends on them;
  - a kept reproduction of an earlier blocking finding that still shows its violation;
  - on supported input, in what this order adds or alters, a counterexample to an invariant a criterion states, a wrong result accepted or a record lost or misfiled;
  - a regression against `main` on supported input;
  - a breach of the clean-room floor or of an authority or credential boundary.

  Supported input is what a kit writer produces or a documented command's contract admits, and a faithful fixture of either counts whoever typed it. A refusal that names its remedy returns nothing where the contract permits that refusal. A check that could not run neither passes nor returns, and counts as no failed judgment. Anything else is recorded as a follow-up with what reopens it.

  The first verification attacks the whole change. After a repair, the verifier reproduces the blockers, judges again what the repair reaches and widens its read where that reach is uncertain. The final review judges the integration, the release surfaces and what the verification named as unread. Every new code identity still gets the full product gate.

Rejected:

- _A copy of the session's gate rows kept in its state file._ It differs
  on where the bound lives. A copy can fall behind the record's writer,
  and the files' own times need no copy.
- _Dropping the gate lines from a prompt's facts._ It differs on what a
  session is told. The scan of a session's stated durations reads those
  rows (`observed-facts.ts:465`), and this order changes no line.
- _A smaller record._ It differs on which side changes, the record or its
  reader in a hook. WO-299 reads the record a tree at a time for the
  status command and waits on its own trigger; a prompt would still parse
  whatever the record then held.

**Execution plan (the executor follows these steps in order; observed at
`af7ecf073`, 2026-12-03):** A step's check is one case run under
`node scripts/harness.mjs bounded -- node --test --test-name-pattern`.

1. The controls, before any source changes. Write the cases of criterion
   1 in `scripts/test-harness.mjs` and run each alone. Rows 1, 2, 4, 5, 6,
   10, 11 and 12 fail at the base, and rows 3 and 7 are each shown failing
   under their named fault. Rows 8, 9 and 13 are shown failing at the
   steps their control names. A row that does neither
   goes back to planning with its output, and the order stops. Then time
   the prompt hook and the Stop hook five times each by the Observed gap's
   method and record the ten figures with the record's size.
2. `packages/skeleton/src/gate-evidence.mjs`: `readGateChecksSince`.
   Check: a case of the reader alone, called on the root of row 4 with the
   time its dispatch began, which returns that row. The prompt's cases
   cannot pass until steps 3 and 4 have joined the reader to the hook. A
   second case of the reader alone, on the root of row 8, returns that
   row, and is shown returning none under the fault that compares a
   file's time with the bound and no margin.
3. `packages/skeleton/src/observed-facts.ts`, `observedFacts`: the bounded
   read where the scope carries `gatesSince`. Check: row 10's case. Then
   row 9's fault, with the row's failing output.
4. `packages/skeleton/src/harness-host.ts`, `observationScope` and the
   scope of `pruneCompletedHarnessSession`: the field and its three
   sources, from one function. Check: the cases of rows 1, 4, 6 and 11.
   Then, with the prompt and the Stop now reading through the bound, the
   faults of rows 8 and 13, each with its row's failing output.
5. `node scripts/harness.mjs emit`, `npm run sync`, `npm run meta`.
6. Time both hooks five times again by step 1's method. Write-backs, then
   the handoff sequence of §Discipline.

**Deliverables:** the reader and its bound; the scope's field; the cases;
the two timings; the write-back.

**Acceptance criteria (all required)**

1. A prompt's facts and a turn's end open only the gate files written
   since their session's bound. Supported input: a gate record the kit's
   own writers wrote, and the prompt and Stop input the host sends. "The
   message" of a Stop is the `systemMessage` of the hook's output. A file "written before" a time is one
   whose modification time the case set to an hour before it. Command:
   `npm test -- --only harness-fixtures`, cases of
   `scripts/test-harness.mjs`.

   | Given | Then |
   | --- | --- |
   | a prompt that opens a turn of a dispatched session, in a root whose hot index and one archive file were written before the dispatch began and hold bytes that are not JSON | the context holds `Gate durations: unknown (no-session-gate-row).` |
   | the same root and prompt | the context holds no `unknown (session-observation-unavailable)` |
   | the same prompt, in a root whose hot index was written after the dispatch began and holds a row of the session's order recorded after it | the context holds that row's line, `Gate <checkId>: <durationMs> ms; recorded <recordedAt>.` |
   | the same prompt, in a root with an archive file written after the dispatch began that holds such a row, and a hot index written before it that is not JSON | the context holds that row's line |
   | a prompt of a session with no dispatch, whose journal's first row was recorded at a time T, in a root whose gate files were all written before T and are not JSON | the context holds `Gate durations: unknown (no-session-gate-row).` |
   | the first prompt of a session with no dispatch and no journal, in a root whose gate files were all written before the prompt and are not JSON | the context holds `Gate durations: unknown (no-session-gate-row).` |
   | the prompt of row 1, in a root whose hot index was written after the dispatch began and is not JSON | the context holds `unknown (session-observation-unavailable)` |
   | the prompt of row 3, in a root whose hot index holds that row and carries a modification time one second before the dispatch began | the context holds that row's line |
   | `observedFacts` called in the root of row 1 with a scope that carries no `gatesSince` | it throws |
   | `observedFacts` called in the root of row 1 with a scope whose `gatesSince` is the time the dispatch began | it returns facts that hold no gate row |
   | a Stop of the session of row 6, in the root of row 6 | the message holds `Gate durations: unknown (no-session-gate-row).`, no `unknown (session-observation-unavailable)` and no line that begins `Session prune: retained;` |
   | a Stop of the dispatched session of row 1, in the root of row 1 | the message holds `Gate durations: unknown (no-session-gate-row).`, no `unknown (session-observation-unavailable)` and no line that begins `Session prune: retained;` |
   | a Stop of the dispatched session of row 3, in the root of row 3 | the message holds that row's line |

   Control: rows 1, 2, 4, 5, 6, 10, 11 and 12 fail at the base, where
   `observedFacts` parses every file of the record whatever its scope
   holds, the parse throws and the hook prints
   `Observed facts at <time>: unknown (session-observation-unavailable).`
   The planner ran row 6 at `af7ecf073` in a copy of the checkout, on the
   first prompt of a session with no dispatch and no journal: a hot index
   that was not JSON and carried a time a month old, and then one such
   archive file, each gave that line
   ([the pass](../planning/passes/standard-pass-2026-12-03.md#controls-the-planner-ran)).
   The planner ran row 11 there as well, with the hot index that was not
   JSON: the Stop hook's message held the unavailable line and
   `Session prune: retained;` with the parser's error. Row 12 was not run.
   Rows 3, 7, 8, 9 and 13 hold at the base. Row 3 fails under the fault
   that reads no file. Row 7 fails under the fault that passes over a file
   it cannot parse. Row 8 fails under the fault that compares a file's
   time with the bound and no margin. Row 9 fails under the fault that
   gives every caller the hooks' bound. Row 13 fails under the fault that
   gives a turn's end its own time of observation as its bound, which the
   old-file rows 11 and 12 would pass. The executor's first step plants
   the first two in the base's reader and records each row failing. The
   other three are faults in what this order builds, and the handoff
   carries their output. Row 8's is planted in the reader at step 2,
   against the reader's own case, and again at step 4, where the prompt
   of row 8 first reads through the reader. Row 9's is planted at step 3
   and row 13's at step 4. The behaviours that must still hold are the
   facts' lines for a session that ran a gate, at a prompt and at a turn's
   end (rows 3 and 13), and a damaged record being reported (row 7).

2. Write-backs land in the affected product document and in
   `docs/evidence/WO-341/decisions.md`; the decisions index is refreshed.

3. `npm test`, `npm test -- --review` and `npm run test:docs` are green,
   and `git diff --check` is clean.

**Preflight:** `npm test -- --only harness-fixtures`,
`npm test -- --only launchpad-planning`, `npm test -- --only harness`,
`npm test -- --only harness-evidence`,
`npm test -- --only runner-fixtures`, `npm test -- --only process-debt`,
`npm test -- --only authority-evidence`,
`npm test -- --only artifact-evidence`,
`npm test -- --only verification-evidence`,
`npm test -- --only feedback-evidence`.

**Evidence gate:** under `docs/evidence/WO-341/`: the decisions, with each
control's failing output; five timings of the prompt hook and five of the
Stop hook before the change and as many after it, by the Observed gap's
method, with the sizes of the hot index and the archive they were taken
against; the handoff's complete run,
review run and document gate. The timings are evidence and no criterion: a
figure in milliseconds belongs to one root's size and one machine, and the
cases of criterion 1 show that the read is not made.

**Write-back duty:** `docs/product/07-execution-guide.md`, "Discipline"
(what a prompt's facts read, beside the line WO-335 added).

**Known issues and carry-ins:**

- A session that has run a gate reads the hot index, and the archive files its gate wrote, at each later prompt and turn's end. Parsing this checkout's hot index took 61 ms. Reopen: a recorded session, after this order, whose prompts the hook held for more than a second after its own gate.
- The day's-use line costs 0.4 s at each prompt where a root declares a day's figure, measured against a usage ledger of 627,912 bytes. Reopen: an instance reports a prompt held for more than a second in a session that ran no gate.
- The host held a message typed while a prompt's hook ran. After this order the hook returns sooner, and what it still costs on a prompt is unknown until step 6 times it. Whether the host holds a message typed in the time that remains is not known. Reopen: WO-342's recorded session, which types a message one second after its dispatch, shows that message held.
- The Stop hook builds the facts twice (`harness-host.ts:8035` and `8046`). After this order each is as cheap as a prompt's. This order does not make them one.
- Every other command that calls `readGateChecks` with no tree still parses the whole record, 618 MB here. WO-299 is the order for the status command's read and waits on its trigger. Reopen for the rest: a command of the kit is reported slow and its profile shows this read.

**Non-goals:** the gate record's size, files and writers; `readGateChecks`
and its other callers; what a session is told about the operator's
messages (WO-342); the day's-use line; the Stop hook's second call.

**Operator-review assumptions:** the facts' lines do not change; the bound
of a session with no dispatch is its journal's first row, and the hook's
own time where the journal holds none.
