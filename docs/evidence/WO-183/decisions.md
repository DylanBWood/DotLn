# WO-183 decisions

## WO-183-D001 — The roadmap rung this order exits is named v2.0.0, as the operator renumbered it

```json
{
  "id": "WO-183-D001",
  "date": "2026-12-18",
  "dispatch": "planning: the 2026-12-18 pass, after receipt 079 was filed",
  "decision": "This order names the roadmap's Teammate-ready rung as v2.0.0 in nine places that said v1.0.0: two in the Cost line, the objective's citation of product 06, the Cites field, step 10's write-back, criteria 4 and 5, the dependency's statement of the section's heading and the first operator-review assumption. The number is the only change, and no criterion asks for anything that it did not ask before. The tenth place, the first observed gap, is dated 2026-09-30 and keeps the number the rung had on that day, which product 06 says how to read. The operator renumbered the rung on 2026-11-11 and left the places that still carried the old number to a later planning pass (WO-276-D073). Five passes ran without doing it. Receipt 079 held this order on criterion 5, because the criterion sends a write-back to a section of product 06 whose heading no longer reads so. The hold is answered by the rename and not by a reason to wait.",
  "evidence": [
    "WO-276-D073 in docs/evidence/WO-276/decisions.md: the operator's direction of 2026-11-11 with the SHA-256 of its two captures, and its follow-up, which names this file, its mentions and the check",
    "docs/product/06-roadmap.md: the heading reads '## v2.0.0 — Teammate-ready', and its section says that a record dated before 2026-11-11 that names v1.0.0 means this rung",
    "Receipt 2026-12-18-planning-1d96ac52bcacdb8d-079: hold-4994abe281637b1cc632de27 on criterion 5, from gpt-6.3-astra over the 30 orders of the horizon",
    "grep -n 'v1\\.0\\.0' over this order after the edit: line 106 alone, in the observed gap dated 2026-09-30"
  ],
  "rejected": [
    {
      "option": "Answer the hold with a reason and leave the text",
      "reason": "Product 06's sentence on dated records lets a reader take the old number for the rung, but the order cannot be activated as filed while its dependency states a heading that no longer reads so, and the condition that reopens the follow-up, a reader taking the old number for a release, occurred in receipt 079."
    },
    {
      "option": "Change criterion 5 alone",
      "reason": "The order would then name one rung by two numbers, and its Cites field and step 10 would still send an executor to a heading that is not there."
    }
  ],
  "reopenWhen": "The operator renumbers the rung again, or a planning pass re-cuts the rung or this order as its exit."
}
```
