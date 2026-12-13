/** Why a phase's cost is unknown: the closed list of causes (WO-140) a
 * PhaseResult record's `cost.cause` takes. A new cause adds a code, never a
 * free-text unknown. */
export const usageCauseCodes = {
  "hooks-fallback":
    "the session's hooks ran in their fallback, so no session observation exists",
  "no-session":
    "no harness session was found for this role and order, so usage had no subject",
  "harness-no-readback":
    "the harness exposes no complete session counter readback; utility-request counters alone are partial",
};
