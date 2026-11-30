# WO-294 final review 001

**Verdict:** pass

**Subject:** The `wo-294` worktree at `b2449a332` with the order's uncommitted change, code identity `770fb909ea23999a8ad6a730a7dff4973f0c7a88a222f8bac9e5d83c853e12cf`, against `main` at `b2449a332`. This is the identity VER-002 judged. Integration took in nothing, and this review changed no source: it edited two guides, regenerated the publication lock and wrote records. I computed the identity with `gateCodeIdentity` after those edits and it is unchanged.

**Actor:** Claude Code 2.1.332, the version the session's hook observed. Model `claude-fable-5-2`, as the session's environment names it. Effort `xhigh`, read from `CLAUDE_EFFORT`, which is the host's selected effort and not its effective effort. The order names `high` for the reviewer, so the attestation records that difference. No worker was launched: 0 of the 20 agent uses.

**Actor attestation:** {"harness":"claude-code","harnessVersion":"2.1.332","model":"claude-fable-5-2","effort":"xhigh","source":"claude-session-readback"}

**Process cost:** entry 101569 tokens; handoff 27159107 tokens; source claude-transcript-message-usage

The handoff figure is the dispatch-scope total read at 2026-11-30T14:29:49.904Z, before the document gate and the result were recorded. Cached input accounts for 26663414 of those tokens. Cost in dollars was unavailable.

## Criterion judgments

Each named case ran alone under `node scripts/harness.mjs bounded -- node --test --test-name-pattern`, anchored at both ends, and each reported one test passed under its own title.

**Criterion 1:** met. `status from the control plane reaches an order with later configuration` passes alone: main's `drive.mjs status WO-999` exits 0 and prints the phase the order's own status gives. On this repository, the released kit in the main checkout still refuses WO-288 on `unknown configuration key "kinds"`, and this tree's `drive.mjs status WO-288`, run with the main checkout as its launchpad, exits 0 and prints `repairing`. VER-001's control on the base is carried, since the base's product code is unchanged.

**Criterion 2:** met. `drive from the control plane reaches an order with later configuration` passes alone. The stand-in host's own record holds one launch of `resume: next` in the order's worktree, and the drive's record keeps the control plane's sandbox election, not the order's.

**Criterion 3:** met. `main integrates an order whose own kit admits a later configuration` passes alone: main's `scripts/worktree.mjs integrate WO-998`, run in the order's worktree with the phase's launchpad environment, exits 0, leaves the order's configuration as it was, completes its receipt and makes `main`'s tip an ancestor of the order's branch.

**Criterion 4:** met. `status from the control plane reaches an order with primary checkout off main` passes alone. With no worktree on `main`, the primary checkout's `drive status` exits 0 and prints `active`.

**Criterion 5:** met. `drive from the control plane reaches an order with primary checkout off main` passes alone: one launch of `resume: next` in the registered target, and `local/drives/WO-999.json` written under the primary checkout's configured control root.

**Criterion 6:** met. `a checkout's own harness check names its unknown configuration key` passes alone: `node scripts/harness.mjs check` exits 1 and names `fixtureSection`. VER-001's planted fault and its comparison of 21 commands are carried, since `scripts/lib/config.mjs` has not changed since.

**Criterion 7:** met. The complete `npm test -- --review` row recorded at 2026-11-30T07:57:52.712Z passed all 46 required suites, with none unrun and 123 tasks run fresh, in 0 h 50 min, at code identity `770fb909…`, the subject's. That selection covers plain `npm test`. `npm run test:docs` is judged on the document row recorded after this report's last edit, which the result transition consumes.

## The earlier blocking finding

VER-001 failed the order on F1: after Git removed the linked `main` checkout a drive began in, `drive status`, `drive why` and the drive refused from the control plane and named no checkout. I extracted VER-001's kept probe unchanged from [its record](../../evidence/WO-294/verification-001-probes.md#f1-after-git-removes-the-linked-main-checkout-a-drive-began-in). Its SHA-256 is `ee0eb5531127d34735c59f0dd27fdbd5f9e77d01ee7494c54a17cb985e2ea11f`, the digest VER-002 records. Run against this tree, all three commands exit 0 from the primary on `main`: status prints `active` with action `next`, `drive why` says no drive of the order has run from this launchpad, and the drive launches `resume: next` in the order's worktree a second time. The repair's three kept cases also pass alone: the removal case, the offline owner named by its path, and the two-account case.

## Integration and release surfaces

`npm run worktree -- integrate WO-294` reported that the worktree is not behind `main`. Both bases are `b2449a332`, no path was resolved, and every claim is carried on the evidence above.

The release surfaces agree. The order's heading, the README release block and the operator commands page say v1.5.1. Origin's newest tag is `v1.5.0`, so v1.5.1 is the next patch and no other release holds it. A patch fits: the change removes two refusals and adds none for a checkout's own commands. `@dotln/skeleton` moves from 0.95.0 to 0.95.1, because the router's first instruction is role text that package emits. The console's exact pin and the two lockfile entries follow it. `npm run release -- check-surfaces --local` and `node scripts/harness.mjs check` pass, the second over 37 generated surfaces.

Five files carry what the v1.5.0 release close left: the release history, the starter's refresh receipt of 01:08 UTC, the siblings page, the tag observations and WO-298's release line in the history page. The receipt, the siblings page and the tag observations name `b2449a332`, the commit `v1.5.0` tags, and the release history names that tag's object, `e1ad5ad2c632`.

## What verification left unread

- **Hook files.** The twelve regenerated files under `.claude/hooks/` differ from the base only in the runtime snapshot's name, `ef8e2f60ecbeaaee` to `36fcf6593b472ddb`.
- **Harness manifest.** Its 94 changed lines are that snapshot name, the target hash and file hashes.
- **Lockfile.** Two lines, the skeleton's version and the console's pin.
- **Projections.** The control projection, the work-order index and history, the decisions index and the sibling pages hold what their records hold. `npm run sync` reported each current.
- **Round one's reports.** I read the four. Their nineteen findings are the eleven distinct ones [WO-294-D005](../../evidence/WO-294/decisions.md#wo-294-d005) disposes, ten fixed and one refuted by a run on both kits.

## Implementation review

I read the whole subject diff: 68 tracked files, the new fixture helper and the order's records, with the seventeen decisions and the handoff.

The design holds as the order states it. One function, `checkoutRoots`, reads another checkout's version and `roots` section, and the lookups that cross checkouts use it. The strict loader and that reader resolve roots through the same function, `declarationRoots`, so the two cannot disagree about a root in a configuration both admit. The planning judgment's first note asked about that. Settings come from the control plane: the sandbox election, the worker selection and the level of the driven-budget stop are read in `trees.main`, and the order's events, budgets and activation are read in the order's worktree under its own roots. Each command still loads its own checkout's configuration strictly at entry (`scripts/drive.mjs`, `scripts/worktree.mjs`, `scripts/release.mjs`).

The repair made the account lookup the largest part of the change. A drive begun in a linked checkout on `main` leaves a small ignored owner record in the primary checkout and an empty marker in that checkout's Git registration. The reader follows the registration, so a move or a branch switch keeps the account, an offline checkout is named by its path, and a removal ends the claim. This is more machinery than the order planned, and D015 and D016 record why keeping every account in the primary was rejected. The drive's lock now follows the primary checkout, so one drive of an order runs in a repository whichever checkout starts it.

## Standing documents

I judged each changed passage of a standing document. Product 07's paragraph on what a command reads of another checkout's configuration, the operator reference's sentence on where to type the phrase, the kit guide's paragraph on release close and the router's first instruction each state the current rule and pass as written. Three passages did not, and I fixed them here ([WO-294-D018](../../evidence/WO-294/decisions.md#wo-294-d018)):

- The kit guide's section on a routed run's stops had lost its first sentence, which says what a routed run stops for. It is back.
- That section and First steps both said "control-plane checkout", a term the kit guide had not held and nobody defined. The section now says which checkout is the control plane, and First steps names the two checkouts.
- Product 07 described new owner records and an older record that names a path alone. No released kit wrote an owner record, so the paragraph now states the one form a drive writes.

The generated pages follow. `npm run sync` found the publication lock stale after the edits and regenerated it, and found its other seventeen rows current. `npm run publication:check` passes, and the export case that reads both guides' links passes alone.

## Findings

All three are follow-ups. None fails a criterion or breaks behavior `main` had. Each was present in the verified subject and inside what VER-002 read, so each is classed `escape`.

- **F1, fixed here.** The kit guide's two passages above.
- **F2, fixed here.** Product 07's account of an older owner record.
- **F3, boarded.** `recordedCheckout` in `scripts/lib/drive-route.mjs` still reads an owner record that names no Git registration, and one case writes such a record by hand. No release wrote that form. VER-002 judged it no regression, and I agree. It is boarded as FUP-58ac9fc664f4e241 for removal ([WO-294-D019](../../evidence/WO-294/decisions.md#wo-294-d019)).

<!-- dotln-findings:start -->

```json
[
  {
    "id": "F1",
    "route": "follow-up",
    "class": "escape",
    "summary": "The kit guide's section on a routed run's stops lost its opening sentence and, with First steps, used the undefined term control-plane checkout; fixed in this review."
  },
  {
    "id": "F2",
    "route": "follow-up",
    "class": "escape",
    "summary": "Product 07 described an older owner record naming a path alone, a form no released kit wrote; the paragraph now states the one form a drive writes."
  },
  {
    "id": "F3",
    "route": "follow-up",
    "class": "escape",
    "summary": "The drive's lookup still reads an owner record without a Git registration, a form no release wrote; boarded as FUP-58ac9fc664f4e241 for removal."
  }
]
```

<!-- dotln-findings:end -->

## Follow-up rows this change matched

`npm run plan -- followups --touching` listed 37 pending rows. I read each against its reopening condition. Four are disposed. The rest are textual matches whose conditions this change did not meet, and they stay as they are.

- **FUP-9c62f95113543599**, the drive's record and account: its first item is delivered by this order's boy-scout change. The other items stay deferred.
- **FUP-5041854090e212ca**, the plan-first view's throw: its condition occurred, since this order edited the view and its context. The throw stands, and the row stays deferred.
- **FUP-0b9d1ba5052aa2b7**, the commands page's three facts: the page changed in its step 3 sentence and in none of the three facts. Deferred again.
- **FUP-006dca0456304cdc**, one treatment for links carried into core evidence: the seam was met again when three of this order's links lacked the title. Set to open for the next planning pass.

Two rows are this order's own and wait for planning: FUP-ce872ac8078183c4, the native Codex entry of an older order after a drive begins off `main` ([WO-294-D008](../../evidence/WO-294/decisions.md#wo-294-d008)), and FUP-58ac9fc664f4e241 above.

## Known issues, judged from the record

1. A root key given another meaning was not constructed. Both readers resolve roots through one function, and an unknown roots key refuses with the file named.
2. A configuration that does not parse ends with `dotln.config.json` named. The reopening condition is not met.
3. From this tree, with the main checkout as its launchpad, status reaches WO-288. No drive was started against that held order. Its condition can be judged from `main` only after the merge.
4. No criterion was returned on a reading. VER-001's fail rested on a regression.
5. The boy-scout item is done: `a thrown phase setup failure prints the saved stop and its account` passes alone.
6. Release close still needs `main` checked out and current. The change adds only a strict load at its entry and the order's roots to its retraction read.
7. A malformed `roots` section stops main's lookup with the file named.

## Limits

- No live host ran. Every launch in the evidence is the fixture's stand-in.
- The complete product gate was not run again. Its row stands at the unchanged code identity.
- VER-002's probe record lists the export case by a shortened title. Anchored at both ends, that title selects no case and the runner still reports the file as one passing test, which I saw. I ran the case by its full title and it passes. Whether VER-002's run selected the case is unknown, and no criterion rests on it.
- The planning judgment's second note stands unreproduced: no fixture lets a planning branch's control files lag `main`'s while the primary checkout serves as the control plane.
- The instrument under review also recorded this work. The session's hooks and `scripts/resume.mjs`, both changed by this order, recorded the dispatch and will record the result.

The branch terms screen covered 83 changed files and found 0 refuse lines and 0 context lines. I read 0 context lines.

Goal alignment: three traps were named before the one material choice, whether to fix wording here, return it or pass it. The first was rewriting sound passages on preference, so only three passages changed, each tied to the standing-document rule. The second was an edit that silently broke a consumer, so no link, label or marked block changed and the export case, the publication check and the document gate were run after it. The third was failing an order with met criteria over a sentence. The NoOp left an undefined term in a guide every instance carries. The outcome matched: the criteria hold, the earlier blocker is gone, and what remained was small enough to fix or board.
