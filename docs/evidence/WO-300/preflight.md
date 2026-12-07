# Recorder preflight

The parent suite ran through `npm test -- --only plan-refutation` in disposable checkouts at the judged base `77b5fc11e5656a1278630ae03c18c171393a6c15` and the activation revision `af7ecf073496839f9328a0997e7ba2a5f4053ed2`. Each ran nine fresh tasks with nine passes in 0 h 3 min. The added controls changed fixture inputs and assertions only. An initial formatting failure in the judged checkout skipped the suite. Formatting that fixture and rerunning reached the assertions below.

| Input at both revisions | Observation reached |
| --- | --- |
| The existing launched criteria review with two findings | The filed IDs were F1 and F2, with one blocking finding and one journaled worker. |
| The existing in-session consistency review with accompanying prose | The filed report retained its findings and the agent tool's attested token count. |
| Two batches in the existing planning review | The merged IDs were b1.F1, b1.F2 and b2.F2. |
| The existing recheck of two prior findings | The recorded outcomes were held for criteria.1.F1 and not-held for criteria.1.F2. |
| W03, successful Codex transport with an assigned file and a conflicting empty stream example | The decoder returned F1 and F2. Removing the file from the same transport fixture returned the empty example as a completed result. |
| W16, valid planning review against one capture | A bare reviewed disposition produced a report. Appending a section note to that cell refused one row and filed no report. |
| W55, explicit prose on the public record command | Exit zero. The round-one report contained zero findings. |
| W56, explicit JSON on the public record command | Exit zero. The round-one report contained F1 and F2. |
| W57, standalone v1 JSON with the format omitted | Exit zero. The round-one report contained F1 and F2. |

The November planning pass records the operational consequence. Nine annotated dispositions kept the first criteria review out of the reviews lane, leaving the next round without a filed prior. [The reads of 2026-11-25](../../planning/passes/data-is-the-record-2026-11-25.md#the-reads-of-2026-11-25)
