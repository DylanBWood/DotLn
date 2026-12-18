# Work-order template

Use this template when filing a new `WO-NNN-<name>.md`. Fill in the
outcome and the registered repository id. The number identifies the order.
For a target that needs a particular revision, append ` @ <full-commit>`
to the repository line. For work on the launchpad itself, omit that line
and use `# WO-NNN — Reader outcome (version assigned at activation)` as
the heading.

```markdown
# WO-NNN — Reader outcome

**Repository:** <id>
**Model:** Assigned model and role requirements.
**Effort:** executor xhigh+; verifier xhigh+; reviewer any.
**Release classification:** Classification and compatibility rationale.
**Cost:** What this process adds and removes in wall-clock, context bytes,
commands, tokens and steps; distinguish measured evidence from unavailable
values. Name a dated acceptance when adding cost without a removal.
**Nomination provenance:** Operator dispatch, source treatment and clean-room screen.
**Depends on:** Actual prerequisite or none.
**Recommended placement:** Recommendation and overlap evidence.
**Cites (read these sections):** Bounded source selectors.
**Objective:** Observable result.
**Observed gap (dated YYYY-MM-DD):** Evidence of the current behavior.
**Design (scope discipline):** Chosen approach, alternatives and reasons.
The grounds for returning an order and the scope of re-verification are
in [How work runs §3](../product/14-how-work-runs.md#3-what-ends-an-order).
**Deliverables:** Bounded changed surfaces.
**Acceptance criteria (all required)**

1. One behavior where its user meets it, and the command that shows it on
   the uncommitted candidate. A second behavior is a second criterion. It
   takes one of three forms (docs/product/14-how-work-runs.md, section 2):
   scenarios, as below; an invariant held by construction, with its one
   choke point and the check that bans the raw call; or a list frozen at a
   named revision, built from a source independent of the code. Supported
   input: its source by name, which is a recording, a file at the tree or
   the values a caller gives the command; of rows written by hand in a
   program's shapes, the rows listed below and no others (section 3).
   The lifecycle binds this paragraph alone, up to the first blank line,
   so the behavior, the input and the command stand in it.

   | Given (one input) | Then (one observable) |
   | --- | --- |
   | The input, with the command as it is typed | The literal the case asserts |

   Control: what fails at the base, or under which planted fault, the
   commit it was run at and its output, or "the executor's first step". A
   control reaches the observation it names. A result that a host, a tool
   or an account decides names its fallback evidence. No existing case is
   held unchanged: name the behaviors that must still hold.
2. Write-backs land in affected product docs and
   docs/evidence/WO-NNN/decisions.md; refresh the decisions index.
3. Required gates green and git diff --check clean.

**Evidence gate:** Exact commands and any bounded live demonstration.
**Write-back duty:** Sources and reopening conditions in the order's decisions
file; the ledger is reserved for operator ideation and planning synthesis.
Record corrections the same day as what was misread, meant and changed.
**Non-goals:** This order's scope exclusions; they are not product prohibitions.
**Operator-review assumptions:** Named unresolved choices.
```

A decision uses a fenced JSON entry with `id`, `date`, `dispatch`, `decision`,
`evidence`, `rejected`, `reopenWhen` and `kind`. A correction also supplies
`misread`, `meant` and `changed`. The generator rejects missing dispatch sources
or reopening conditions. See [WO-126's entries](../evidence/WO-126/decisions.md).
