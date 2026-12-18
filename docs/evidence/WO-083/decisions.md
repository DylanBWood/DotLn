# WO-083 decisions

## WO-083-D001 — The non-goal on the stranger test names the roadmap rung v2.0.0, as the operator renumbered it

```json
{
  "id": "WO-083-D001",
  "date": "2026-12-18",
  "dispatch": "planning: the 2026-12-18 pass, after receipt 079 was filed",
  "decision": "This order's non-goal on the stranger test names the roadmap's Teammate-ready exit as v2.0.0 where it said v1.0.0. The number is the only change, in the one place this order names the rung. The operator renumbered the rung on 2026-11-11 and left the places that still carried the old number to a later planning pass (WO-276-D073), and this pass makes the change here with the same change in WO-183 (WO-183-D001), so that the two orders that name the rung agree with product 06.",
  "evidence": [
    "WO-276-D073 in docs/evidence/WO-276/decisions.md: the operator's direction of 2026-11-11 with the SHA-256 of its two captures, and its follow-up, which names this file and its one mention",
    "docs/product/06-roadmap.md: the heading reads '## v2.0.0 — Teammate-ready'",
    "grep -n 'v1\\.0\\.0' over this order after the edit: no line"
  ],
  "rejected": [
    {
      "option": "Leave this order for the pass that next amends it",
      "reason": "The follow-up of WO-276-D073 names both orders, and a rename made in one of them alone would leave the follow-up open for a single line."
    }
  ],
  "reopenWhen": "The operator renumbers the rung again, or a planning pass re-cuts the rung or its exit."
}
```
