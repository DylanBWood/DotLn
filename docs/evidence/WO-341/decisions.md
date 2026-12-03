# WO-341 decisions

## WO-341-D001 — Assign application target v1.9.2

```json
{
  "id": "WO-341-D001",
  "date": "2026-12-03",
  "dispatch": "resume: next; release prepare",
  "decision": "Assign application target v1.9.2, the next patch above the observed release baseline v1.9.1, to the heading and the README version claim.",
  "evidence": [
    "release baseline v1.9.1 (ancestral local release tags, excluding annotated starter refresh tags)",
    "patch classification declared in docs/work-orders/WO-341-a-prompt-reads-no-gate-evidence-older-than-its-session.md"
  ],
  "rejected": [
    {
      "option": "An activation-completion paragraph in the roadmap",
      "reason": "The roadmap derives its release history from tags. This decision records the baseline and classification used to assign the target."
    }
  ],
  "reopenWhen": "The observed baseline or the classification changes before publication; a later collision is recorded as its own decision."
}
```

## WO-341-D002

The prompt and Stop use the dispatch start, the first journal row, or the observation clock, in that order. Pruning derives the same scope. The gate reader examines the hot index first because a writer archives evictions before replacing it. Eligible archives and hot rows then go through the existing deduplication and chronological ordering. A two-second allowance admits rounded modification times. The row filter still applies the exact session bound and work order.

```json
{
  "id": "WO-341-D002",
  "date": "2026-12-03",
  "dispatch": "resume: next",
  "decision": "Select gate files by modification time when rendering session facts. Preserve the full-history reader for callers that supply no gate bound.",
  "evidence": [
    "recordGateChecks writes evicted rows to archives before replacing the hot index. Both reader cases and the thirteen session scenarios passed individually.",
    "hook-timings.json records twenty installed-hook calls against the same gate files."
  ],
  "rejected": [
    {
      "option": "Drop gate durations from the prompt",
      "reason": "The recent-row controls and the scan of reported durations require those rows."
    },
    {
      "option": "Keep a second copy of each session's gate rows",
      "reason": "A second writer could fall behind the canonical gate history."
    }
  ],
  "reopenWhen": "A supported writer places a row in a file dated earlier than the allowance, or a session that ran a gate records a prompt hook held above the work order's reopening threshold."
}
```

### Controls on the base

Each case ran alone with `node scripts/harness.mjs bounded -- node --test --test-name-pattern '<anchored case title>' scripts/test-harness.mjs`. The base was `af8b6cada`. Row numbers below refer to criterion 1. Times in output quotations belong to the fixture clock.

| Row | Base result | Output at the failing assertion or behavior witnessed on a pass |
| --- | --- | --- |
| 1 | Failed | Expected `Gate durations: unknown (no-session-gate-row).` and received `unknown (session-observation-unavailable).` |
| 2 | Failed | The prompt contained `unknown (session-observation-unavailable)`, which the assertion excludes. |
| 3 | Passed | The prompt printed the recent hot row and its recorded time. |
| 4 | Failed | Expected `Gate npm test: 125 ms; recorded 2026-12-03T08:16:59.914Z.` and received `unknown (session-observation-unavailable).` |
| 5 | Failed | Expected the no-session-gate-row line at the journaled prompt and received `unknown (session-observation-unavailable).` |
| 6 | Failed | Expected the same line at a first prompt and received `unknown (session-observation-unavailable).` |
| 7 | Passed | The recently damaged index produced the unavailable-observation line. |
| 8 | Passed | The prompt printed the row despite a file time one second before dispatch. |
| 9 | Passed | The full-history caller threw `SyntaxError` on the damaged old index. |
| 10 | Failed | The bounded caller threw `SyntaxError: Unexpected token 'd'` while parsing the old index. |
| 11 | Failed | The undispatched Stop returned `unknown (session-observation-unavailable).` and `Session prune: retained; Unexpected token 'd'`. |
| 12 | Failed | The dispatched Stop returned `DotLn advisory: runtime-unavailable: host facts or pinned runtime unavailable (SyntaxError: Unexpected token 'd', "damaged gate record " is not valid JSON)`. The missing session facts led to D003. |
| 13 | Passed | The dispatched Stop printed the recent hot row. |

### Faults detected by the cases

Each substitution was made in the compiled module used by the test and its installed fixture, then the original bytes were put back. Each named test exited 1 under its fault.

| Stage and case | Substitution | Failing output |
| --- | --- | --- |
| Base, row 3 | Return an empty array for every gate read | Expected the recent `Gate npm test: 125 ms` line. The prompt printed `Gate durations: unknown (no-session-gate-row).` |
| Base, row 7 | Return an empty array on a JSON parse error | Assertion expected `unknown (session-observation-unavailable)`. The prompt printed `Gate durations: unknown (no-session-gate-row).` |
| Reader, rounded-time case | Compare the modification time directly to dispatch | Deep equality failed. The reader returned `[]` for the expected hot row. |
| Scoped facts, row 9 | Give callers without a gate bound the dispatch start or observation clock | `Missing expected exception (SyntaxError).` |
| Hook, row 8 | Remove the reader's file-time allowance | Expected `Gate npm test: 125 ms; recorded 2026-12-03T08:20:01.560Z.` and received `Gate durations: unknown (no-session-gate-row).` |
| Hook, row 13 | Give Stop its observation time as the gate bound | Expected `Gate npm test: 125 ms; recorded 2026-12-03T08:20:03.392Z.` and received `Gate durations: unknown (no-session-gate-row).` |

After restoring the last fault and fixing the dispatched Stop, the 13 scenarios and both reader cases passed individually. The journal case also put damage between two journal entries, and the bounded caller read a recently written file with an older row and another order's row. These checks distinguish a journal start from a later prompt and a file's modification time from an individual row's timestamp.

The timings cover a fresh session. They measure installed hook process time on one machine. Host message delivery and active-order Stop latency were outside that measurement. [Raw samples, record size and method](hook-timings.json)

## WO-341-D003

The real executor fixture exposed another source of gate reads. The aggregate Stop gathers application evidence for the current code and tree. On a parse error that lookup escaped to the top-level runtime advisory, replacing every fact in the message. After installing the bounded session reader, row 12 still failed this way. Its session-facts assertion passed after the Stop handled the failed lookup for that check. The message named the pending application check, the journal recorded `completionReady: false`, and pruning completed. The completed adjacent repair is `adjacent-0001`.

```json
{
  "id": "WO-341-D003",
  "date": "2026-12-03",
  "dispatch": "resume: next",
  "decision": "Keep the application check pending when Stop cannot collect its evidence, and deliver the independently observed session facts.",
  "evidence": [
    "Criterion 1 row 12 failed on the base and after the scope change, then passed under the bounded wrapper after the Stop repair.",
    "harnessFeedbackFacts uses findGateCheck for npm test and git diff --check. The Stop still uses their subject and identity rules."
  ],
  "rejected": [
    {
      "option": "Discard the application check when its input is unreadable",
      "reason": "Its success would be unsupported."
    },
    {
      "option": "Make the fixture use a dispatch with no completion duty",
      "reason": "That would miss the failure of an ordinary executor Stop."
    }
  ],
  "reopenWhen": "A failed application-evidence lookup yields a ready completion or prevents delivery of the independent facts."
}
```

## WO-341-D004

On row 12's root, a process-local observer wrapped `node:fs.readFileSync` in the installed finish hook and projected the basename class and calling functions. The old hot index was opened twice. The first stack included `findGateCheck` and `harnessFeedbackFacts`. The second included `dispatchStanding`. Neither stack included `observedFacts`. The hook still passed row 12's message and prune assertions.

The completion check can legitimately consume a standing pass from an earlier session. Dispatch accounting counts runs from the phase's bound, which can predate the current session. Giving either caller the current session's start could erase valid evidence. The order expressly preserves other callers of the full-history reader and the gate writers. The physical read counterexample therefore remains for the verifier alongside the passing message cases.

```json
{
  "id": "WO-341-D004",
  "date": "2026-12-03",
  "dispatch": "resume: next",
  "decision": "Record the dispatched Stop's two historical readers for planning. Criterion 1's statement about every file opened exceeds its session-facts design.",
  "evidence": [
    "Installed dispatched Stop, bounded single-case run with a readFileSync stack observer: hot / findGateCheck, harnessFeedbackFacts; hot / dispatchStanding.",
    "packages/skeleton/src/gate-evidence.mjs, findGateCheck, accepts standing product evidence by code identity. scripts/lib/dispatch-bound.mjs, dispatchStanding, filters complete runs from the phase start."
  ],
  "rejected": [
    {
      "option": "Apply the session start to the completion and budget lookups",
      "reason": "Older valid checks can establish completion and a resumed dispatch can inherit an earlier phase bound."
    }
  ],
  "reopenWhen": "Planning takes up the witnessed dispatched Stop read and can preserve both cross-session completion reuse and phase-wide accounting.",
  "followup": "Design and test a dispatched Stop that avoids historical gate-file reads while preserving earlier eligible completion evidence and phase-wide run counts. Include file-open tracing and installed-hook timings on a used checkout."
}
```

## WO-341-D005

The bounded reader and hook changes are in the skeleton package. Its patch moves from 0.99.0 to 0.99.1. The console dependency and the workspace lockfile pin that version. The installed hooks select the emitted runtime. The evidence registry selected authority revision 001 for this order after checking its changed source inputs. The other selected editions passed their existing checks.

```json
{
  "id": "WO-341-D005",
  "date": "2026-12-03",
  "dispatch": "resume: next",
  "decision": "Apply the patch compatibility impact to skeleton and regenerate the surfaces derived from its code and the assigned kit version.",
  "evidence": [
    "The changed package source paths are under packages/skeleton/src. packages/console/package.json pins the workspace dependency exactly.",
    "node scripts/harness.mjs emit refreshed the installed runtime pins. npm run sync selected docs/evidence/WO-341/authority/001 and refreshed the operator commands page.",
    "After the Discipline write-back, npm run publication:check identified a stale software-engineer-toc.md source lock. The publication sync derives its replacement from the current linked product sections."
  ],
  "rejected": [
    {
      "option": "Bump the console package itself",
      "reason": "Its source and interface are unchanged and its dependency pin carries the compatibility update."
    }
  ],
  "reopenWhen": "Integration consumes the assigned version or a generated check reports stale source inputs."
}
```

## WO-341-D006

Round 1 paired three specialist reviews with one independent combined review of the same tree. Ten report entries described five distinct findings. The criteria and combined workers reported gpt-6.2-sol at max through their own Codex session readback. The design and consistency workers reported their model and effort as unknown. The reports are in this order's local reviews lane.

| Finding | Writer and observed effect | Judgment and cost |
| --- | --- | --- |
| Historical files at a dispatched Stop | The gate writer produced valid old hot and archive rows. With per-file tracing, the criteria reviewer observed two completion reads of the hot file, one completion read of the archive, and a standing read of each. The displayed session facts passed. | The whole-Stop invariant fails on supported input. Simply applying this session's timestamp could produce a wrong completion judgment or an understated phase count. Changing those historical readers or their evidence contract exceeds the filed design. Carry criterion 1 unmet to verification and record the planning work in D004. |
| Decisions-index destination | The decision author placed two subordinate headings between the decision heading and its JSON. The index writer chose the nearest one. Its link opened below the decision and the base results. | Correct the authored block placement and regenerate the index. This inexpensive document correction makes the decision reachable from its start. |
| Journal reread at prune | An undispatched session with journaled messages supplies the first timestamp. Pruning reads that journal once to build its scope and again to fold task observations. | The returned facts and pruning decision are correct. Reusing the parse would change the collection interface and warrants measurement with a long journal if this path again delays an undispatched turn. |
| Feedback source inventory | The skeleton version and workspace dependency pin change `packages/skeleton/package.json` and `package-lock.json`. Both belong to `FEEDBACK_SOURCE_PATHS`, contrary to the cost forecast in the order. The feedback checker normalizes those version labels and the selected edition passed. | Correct the actual cost account here and in the handoff. No new live feedback episode or change to its judged behavior was needed. |
| Repeated eligible gate reads | A recent archive file was read twice while rendering a prompt. At Stop the facts collector opened a recent hot file four times. The normal gate writer and hooks produce both inputs. | This finding concerns existing repeated collection. Consolidation would require preserving observations added by the message scan and the prune's response to unreadable evidence. The order names a measured slow prompt after a session gate as the trigger for that work. |

```json
{
  "id": "WO-341-D006",
  "date": "2026-12-03",
  "dispatch": "resume: next, paired review round 1",
  "decision": "Correct the index destination and feedback cost account. Carry the dispatched Stop counterexample to verification and retain the measured triggers for further performance work.",
  "evidence": [
    "The criteria, design, consistency and combined reports judged tree d553983c253044a0ec59d7950bc87be1068787a6 against af8b6cada48bece358b0406a036399a12f742e68.",
    "Independent bounded probes traced both supported old gate data and the damaged index. The public follow-up for the two historical readers is FUP-04959ccf4eefeac9.",
    "decisionBlocks uses the closest preceding heading. The consistency review checked the generated index, publication links, normalized feedback identity and fixture manifests."
  ],
  "rejected": [
    {
      "option": "Treat passing message assertions as proof of every file opened",
      "reason": "File-open instrumentation observed the valid historical data being read."
    },
    {
      "option": "Edit the generated decision index directly",
      "reason": "Its next regeneration would restore the wrong destination."
    }
  ],
  "reopenWhen": "A subsequent review supplies a way to meet the physical-read requirement within the filed design or a measured hook delay meets a recorded performance trigger.",
  "roundFindings": [
    {"id":"historical-stop-reads","finders":["criteria","design","consistency","combined"],"class":"criterion","disposition":"recorded"},
    {"id":"decision-index-anchor","finders":["design","consistency","combined"],"class":"lesser","disposition":"fixed"},
    {"id":"prune-journal-reread","finders":["design"],"class":"improvement","disposition":"recorded"},
    {"id":"feedback-pin-inventory","finders":["consistency"],"class":"lesser","disposition":"fixed"},
    {"id":"eligible-gate-rereads","finders":["combined"],"class":"improvement","disposition":"recorded"}
  ]
}
```

## WO-341-D007

```json
{
  "id": "WO-341-D007",
  "date": "2026-12-03",
  "dispatch": "resume: next",
  "kind": "correction",
  "misread": "A role label identified the author but did not satisfy the document check's dispatch format.",
  "meant": "The dispatch field begins with the actual control prefix and can carry a short paraphrase of the work.",
  "changed": "The five authored decisions now name the implementation dispatch, and their derived indexes are refreshed.",
  "decision": "Use the implementation dispatch in D002 through D006 and rerun the document gate on the corrected records.",
  "evidence": [
    "The first document gate exited 1 at 2026-12-03T09:26:38.227Z. docs-check reported five dispatch-format failures and the runner stopped before sixteen later suites.",
    "scripts/docs-check.mjs validates new decision records with validDispatch. The release assignment in D001 already used the required control prefix."
  ],
  "rejected": [
    {
      "option": "Grandfather the invalid labels in the document baseline",
      "reason": "The affected decisions are newly authored in this work order."
    }
  ],
  "reopenWhen": "The document gate reports an invalid dispatch field in these records."
}
```

## WO-341-D008

The final review traced which gate files each installed hook opens, in a scratch clone of this worktree, with the order's own fixture and a preloaded observer that logs every read of a gate file with the file's modification time and the calling functions. The account of each run is in [the report](../../final-reviews/WO-341/FINAL-001.md).

```json
{
  "id": "WO-341-D008",
  "date": "2026-12-03",
  "dispatch": "resume: final review",
  "decision": "Pass WO-341 at code identity ca33e858ce25cdaa286313774725ba2387308eda028669ec46653665a864e888. Carry criterion 1's defect record (contradiction, ordinal 4) on the reviewer's own evidence, judge criteria 2 and 3 met, list no new finding, and leave the dispatched Stop's two historical readers to FUP-04959ccf4eefeac9, disposed open for the next planning pass.",
  "evidence": [
    "Integration on 2026-12-03 took in nothing: the worktree's HEAD, main and origin/main are af8b6cada48bece358b0406a036399a12f742e68, and the code identity is the one VER-001 judged.",
    "This worktree, 2026-12-03T16:09:01Z: the reviewer session's bound is 2026-12-03T16:01:24.450Z and the hot index was last written 2026-12-03T14:49:26.072Z. findGateCheck returns the passing complete review row recorded 2026-12-03T09:23:39.484Z at the identity, which this review's completion consumes; readGateChecksSince at the session's bound returns no row.",
    "Traced case, one bounded run at 2026-12-03T16:11:15Z, passed in 6,107 ms. Dispatched session over 300 rows recordGateChecks wrote (a 256-row hot index and 16 archive files, file times an hour before the dispatch): the prompt opened no gate file; the Stop opened every file through findGateCheck, called from harnessFeedbackFacts, and through dispatchStanding, and none through observedFacts. After the session's own gate the prompt read only the two files written since the bound and printed that gate's line; the Stop still opened the 15 older archive files through each of the two readers.",
    "Same run: a session with no dispatch opened no gate file at its prompt or its Stop over the same kind of record; a dispatched session in a root with no gate record printed the no-session-gate-row line at both and opened nothing; a dispatched Stop over old damaged files delivered the facts, kept the application check pending, named the parser's error on the dispatch-standing line and journaled completionReady false, which is D003's reopening condition not met.",
    "Read in source, not run: each of the three places in packages/skeleton/src/harness-host.ts that assign a session's start keeps a start it already holds, so a second dispatch in one session moves no bound forward; and the one writer that stamps a row's order, in scripts/test-runner.mjs, writes its identifier or leaves the field out, so a session with no order matches no row a kit writer wrote, whatever its bound."
  ],
  "rejected": [
    {
      "option": "Judge criterion 1 met on its thirteen rows",
      "reason": "The rows pass, and the trace shows the criterion's first sentence false of a dispatched Stop on a record the kit's writers wrote."
    },
    {
      "option": "Fail the review on that sentence",
      "reason": "The two readers are code this order neither adds nor alters, its non-goals keep them, and a read bounded at the session's start would not find the completion evidence this review consumed."
    },
    {
      "option": "List the dispatched Stop's reads as a finding of this review",
      "reason": "The executor's review round and VER-001 found and boarded them; a second entry would count one known issue twice."
    },
    {
      "option": "Add the lookup's error to the pending line in this review",
      "reason": "The error stood on the dispatch-standing line of the same message, and a source edit owes a new complete run of 0 h 48 min for a wording change."
    }
  ],
  "reopenWhen": "A session that ran a gate is shown facts without that gate's row on a record the kit's writers wrote, a failed application-evidence lookup yields a ready completion, or planning takes up FUP-04959ccf4eefeac9."
}
```
