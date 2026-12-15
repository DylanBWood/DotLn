# Every document says what it holds — 2026-12-15

## Answer

- Codex does thin work in every role because nothing says what a pull
  request, a report, a decision or a work order must hold.
- Each model fills that gap its own way, and Claude writes two to four times
  as much as Codex, though no one asked for either amount.
- Thirteen finished orders took up this subject, each fixed one part, and none
  said what a document holds, so pull request #91 met every check in force.
- In code, comments and test titles show the author, and with the comments
  removed a reader still sorted 15 of 16 functions, by their messages and
  joined strings.
- The instance sat idle because the kit told it to end its turn when a publish
  is declined, and that publish had only a pipe added to it.
- The answer is one file of forms, from which the kit writes every heading and
  in which the model fills in short texts with limits.
- Given such a form, both models wrote the same parts of a pull request, in 612
  and 556 words, and given the code standard, each wrote five one-line comments.
- Seven orders carry this, WO-353 to WO-359, and until each is released its
  part of the page of forms is filled in by hand.
- A form grows only on the operator's word, and no finished example is kept to
  copy.
- One decision of the operator's is replaced, and they can take it back: a title
  now has a limit, 90 characters, where since 2026-09-09 no number refused one.

## Readings

Core is this repository at `b90d6a3e8`; the instance is the operator's
personal one. The operator's work instance cannot be read from this machine,
and nothing here describes it. Counts of sessions come from this machine's
journals and transcripts. The scripts are in
[the folder beside this document](archive/every-document-says-what-it-holds-2026-12-15/README.md).

### Documents

Median words by Claude and by Codex, with the number of documents:

| Document | Core | Instance |
| --- | --- | --- |
| Pull request body | 877 and 225 (217, 6) | 1,005 and 134 (31, 1) |
| Release notes | 1,260 and 431 (217, 6) | 1,054 and 315 (31, 1) |
| Final review | 3,439 and 1,096 (217, 6) | 3,301 and none (8, 0) |
| Verification that passes | 2,494 and 1,348 (172, 77) | 2,389 and 1,531 (4, 4) |
| Verification that fails | 2,800 and 1,650 (112, 80) | none and 2,045 (0, 2) |
| Handoff | 1,738 and 834 (39, 86) | 1,134 and 996 (12, 20) |
| One decision | 429 and 236 (2,000, 1,811) | 290 and 239 (56, 35) |
| Its `decision` field | 120 and 39 | 63 and 37 |
| Its evidence | 111 and 63 | 105 and 82 |
| Its reopening condition | 23 and 18 | 22 and 21 |

One cut on the number of words names the host of all 223 pull request bodies
in core.

### Code

The 173 core orders with at least 60 added lines of code and one executing
host: 45 by Claude and 128 by Codex. Since November, 17 and 18.

| Median by Claude and by Codex | All | One cut names the host in | Since November | One cut names the host in |
| --- | --- | --- | --- | --- |
| Comment lines for each 100 of code | 8.8 and 1.8 | 166 of 173 | 15.3 and 2.9 | 35 of 35 |
| Words in a test title | 16.8 and 12.0 | 148 of 166 | 21 and 11 | 29 of 34 |
| Comments on exported declarations that open with a noun phrase, of 100 | 67 and 17 | 114 of 146 | 78 and 25 | 23 of 28 |
| The best of twelve other counts | 6.4 and 6.2 | 130 of 173 | 8 and 10 | 24 of 35 |
| Naming the commoner host each time | | 128 of 173 | | 18 of 35 |

The twelve are of size, names, structure, messages and joined strings. The
best is the number of arrow functions, and since November the length of a
function. The longest refusal of an order has a median of 24.5 words by Claude
and 14 by Codex since November, yet one cut on it names the host in 12 of 27.

The instance's Angular code shows the same in its TypeScript: 5.9 comment
lines for each 100 of code by Claude and 0.8 by Codex.

### The form test

Both models got the same finished review and the same task: write its pull
request. Codex ran GPT Astra 6.3 and Claude ran Opus 5.5, both at `max`.

| The order reviewed | What the writer was given | Codex | Claude |
| --- | --- | --- | --- |
| The instance's WO-040 | Nothing but the rules in force: the real ones, #91 and Claude's two nearest in size | 134 words | 666 and 689 |
| The same | Today's instructions, at verbosity low and high | 286 and 344 | |
| The same | A list of eight things, "in full", at verbosity low and high | 2,901 and 2,846 | |
| The same | A form with a limit on every text and none on a list | 1,700 | 1,188 |
| Core's WO-318 | The same form with a limit on every list | 612 | 556 |
| Core's WO-318 | Nothing but the rules in force: the real one, #319 | | 826 |

The first form left its lists open, and Codex wrote 27 things to look at where
Claude wrote 15. With a limit on each list, both kept every limit. The two
texts have the same parts, the same three open follow-ups and sentences of the
same length, 18 and 19 words at the median. They differ in which two or three
points the reader is asked to check.

### The code test

Both models wrote the same small module with its tests under a standard.

| The standard for a comment | Codex: code, comment lines, tests | Claude: code, comment lines, tests |
| --- | --- | --- |
| One sentence, two at most | 108, 8, 15 | 79, 14, 26 |
| One sentence on one line | 101, 5, 23 | 95, 5, 22 |

Under the first standard Claude wrote two sentences on every exported function
and Codex on one of three, so the page now asks for one line. Under that one
each wrote five comments of one line. The titles of all 86 tests in the four
modules kept the limit of 12 words. Claude's first run of the second standard
wrote no file in its 20 minutes; the one counted took 33, and Codex's 4.

That standard had no row yet for messages, strings or a comment's first word,
and the messages still differ. Claude wrote "Line N is not JSON" where Codex
wrote "Invalid gate row". The page now gives a message a pattern, as it gives
one to a test title.

### A blind reader

One fresh reader got ten functions, four pull requests and 28 single texts
with their authors, and then sorted items without one.

| What it sorted | Right | Chance of that by guessing |
| --- | --- | --- |
| Pull requests as they were published | 6 of 6 | 1 in 64 |
| Functions as they were written | 10 of 12 | 1 in 52 |
| Other functions, with their comments removed | 15 of 16 | 1 in 3,855 |
| Single texts of the two forms filled in for WO-318 | 13 of 28 | 7 in 10 |

Of the 16 functions it named six by their messages or by strings joined with
`+`, four by a subject that the examples held too, and three by a guess. All
thirteen were right. In the comments it read Claude's as a noun phrase and
Codex's as a reason. So the standard has a row for messages and one for
strings, and it names the word a comment starts with.

It is not shown that code written under the standard hides its author: two
modules of one task are too few to sort. A reader sorts sixteen functions at
the fifth release after WO-355.

### Publishing

| What | Count |
| --- | --- |
| Publish commands run by Claude sessions on this machine | 56 |
| Typed as the kit writes them | 26, all admitted |
| With something added, mostly a pipe or a redirect | 30, one denied |
| Target publishes that ran the spelling the completion command prints | 0 of 15 |
| Minutes the instance's session then sat idle | 24 |
| Completion commands refused because the actor was typed twice and differed | 2 of 92 |

The host keeps about 30 days of transcripts, so a later count reads other days.

The denied one is WO-048's draft of 2026-12-14. The host's rule admits the bare
command and no altered one. The session then did what the kit told it: a
declined publish is not tried again in any form, and the turn ends
(`packages/skeleton/src/loadouts/contributor.ts:444`, from WO-298, kept on
purpose by WO-343).

### Where the evidence qualifies the complaint

- Codex executed and reviewed #91; Claude verified it in between.
- Codex verifiers fail orders more often than Claude's: 80 of 157 judgments
  against 112 of 284.
- The role texts are the same bytes on both hosts.
- Given a fixed brief and a fixed form for its report, Codex reviewed this
  pass's orders twice, in 13 minutes each time. It names 89 and 102 files it
  read, and its 30 findings all held.
- In core's last eighteen orders the one Codex final review took 45 steps and
  the others 76 to 667.
- Astra 6.3 reasons less between steps than Astra 6 did at the same setting:
  a median of 40 tokens against 243, in few samples and for no known cause.
- The planning pass the operator remembers is most likely that of 2026-10-30,
  in which two passes planned the same items without seeing each other.
  Codex's four orders (pull request #256, closed) have 954 to 1,780 words, name
  6 to 12 files and refer to no line. Claude's three have 2,807 to 4,400
  words, 19 to 21 files and six lines. The recorded comparison names six
  things Codex's pass did better and four that Claude's did
  ([the comparison](node24-features-config-plan-first-no-work-stream-2026-10-30.md#the-other-pass-read-after-the-operator-lifted-the-blindness)).

### Failures, conditions and follow-ups

`npm run plan -- failures` lists nine items since 2026-12-13, all of them
WO-318's: a verification and a final review that failed, two repairs, three
corrections, and one escape found in each of its two final reviews. Its two
failures were a lost planning publication and a grant that a live session
could not record. Both were repaired in the order. There was no stop at a
bound and no host denial in core.

`npm run plan -- conditions` printed four conditions that hold, all on the
gate's time, which is WO-346's subject, and ten it could not measure: its
probes ran out of their own time or need the slow form. No GitHub issue is
open in the three repositories.

The register has 2,007 rows. This pass added six and disposed thirteen: three
declined, six deferred with what reopens them, and four taken by WO-353,
WO-354 and WO-355. The three rows WO-318 left open are among the deferred.

The condition of one earlier decision occurred here. The count over the whole
history stopped once with `EBADF`, in the channel TypeScript keeps to its
parser, and the rerun passed. WO-287-D072 of 2026-11-18 asked to file that
fault when it came back. About 7,000 quick starts of the reader and eight
repeats of the count did not show it again, so its cause is unknown. WO-355
makes a failed start once more.

## Earlier fixes

The orders that were to have settled this subject. _Held_ means that what the
order changed still works; _broke_, that what it was for came back.

| Order | What it changed | Verdict | What shows it |
| --- | --- | --- | --- |
| The rule of 2026-09-07 against creep | A document is sized from its content, never from the one before it | Broke | It is prose that nothing holds: titles grew again, and 31 acceptances raised what a role reads |
| WO-126 | A title is a headline, and no number refuses its length | Broke | The 268 titles merged since have a median of 119 characters |
| WO-173 | One judged line for each criterion in a handoff | Held | It asks for no other part |
| WO-182 | A readiness table for a target's pull request | No occasion | It is checked only with a flag that no ordinary publish passes |
| WO-188 | No order or finding number leads a comment | Held | It does not say when to write a comment |
| WO-191 | Five style settings for published text | Broke | They refuse and change nothing, and all five hold the default |
| WO-227 | Heading first, process cost last | Held | #91 has that shape and 134 words |
| WO-235 | The contract is read before the last example | Broke | Where no contract speaks, the writer chooses |
| WO-238 | Kinds of document and their readers | Held | It does not say what each holds |
| WO-246, WO-257 | Rules that admit the publish commands | Held | 30 of 56 commands had something added, which the rules do not admit |
| WO-298 | A declined publish ends the turn | Broke | It kept the instance idle for 24 minutes |
| WO-301 | A record of each phase's verdict and evidence | Held | The report beside it stays in the writer's own form |
| WO-343 | One spelling of the publish | Broke | The verifier's text never had it, and the rule on a declined one was kept |

The remedies of the [last pass](standard-pass-instance-returns-2026-12-13.md),
and the classes [the critic of the critics](every-document-says-what-it-holds-2026-12-15-critic-of-the-critics.md)
found since:

| Remedy or class | Verdict | What shows it | What this pass does |
| --- | --- | --- | --- |
| WO-319: a fresh planner and refuter at a second failed judgment | Held | WO-318 ended after two failures, with three known follow-ups left open to protect the count | The executor's seventh duty names them |
| A control reaches its observation (product 14 §2) | Broke | WO-318's cases held rows in an order the host wrote once in 968 | Product 14 §2 asks for recorded rows |
| The kit says one thing and does another: WO-348 | Not done | It waits in the sequence | It stays, and WO-353 and WO-358 give each command one source |
| The operator is answered first: WO-344 | Not done | It is next in the sequence | It stays first |
| A choice is handed to the operator: WO-345, for the bound | Not done | A push was put to the operator on 2026-12-14 | WO-353 gives the sentence for a declined command |
| A decision's `dispatch` is checked at the gate | Broke | WO-318-D012, the next day | WO-356's command fills it in |
| A claim before its check, declined | Came back | About seven times since, and at least sixteen in this pass | WO-357: a claim carries its line or output |
| A figure misstated, declined | Came back | About six times | WO-354 and WO-356 take figures from the records |
| Write-backs by hand at a final review: WO-350 | Not done | A third time, in the instance on 2026-12-15 | It stays |
| A consumer missed, declined | Condition not met | Twice, and seven times in this pass's own orders, each found by a review | Declined as before |
| The last critic's recommendations 3 and 5 | Not done | Neither filed nor declined | Product 07 asks each pass for a verdict on every remedy |
| A session's own new file fails a check | New | Five times | WO-356's command writes and formats it |
| zsh's read-only names, such as `modules` | New | Three times | Nothing: the kit's shell diagnostic names the variable when it happens (`packages/skeleton/src/harness-command.ts:510`) |
| The host's prompt rows are journaled without the operator as their source | New | 0 of 450 since November | Traced to the cap's grant (WO-318 repaired it), WO-344, the failures reading and WO-357, which counts such a row |

## Orders

| Order | What it does | Why it stands there |
| --- | --- | --- |
| [WO-353](../../work-orders/WO-353-a-publish-is-one-command-the-kit-finishes-and-an-altered-one-runs-as-the-kit-wrote-it.md) | One function returns the whole publish command, an altered one runs as the kit wrote it, and a declined one no longer ends the turn | After WO-344, since it stopped an instance |
| [WO-354](../../work-orders/WO-354-a-pull-request-and-its-release-notes-are-rendered-from-what-the-reviewer-recorded.md) | The reviewer fills in fields, and a command writes the pull request and the release notes | The document the operator named |
| [WO-355](../../work-orders/WO-355-code-has-one-standard-and-a-check-holds-every-changed-line-to-it.md) | One standard for comments, test titles, messages and joined strings, checked on changed lines in core and in a target | The four things that show the author of code |
| [WO-356](../../work-orders/WO-356-the-phase-reports-and-the-decisions-are-rendered-from-their-records.md) | Handoffs, verifications, final reviews and decisions are filled in and rendered, and a duty left undone shows | It extends WO-354's forms |
| [WO-357](../../work-orders/WO-357-a-work-order-and-a-pass-document-are-rendered-from-a-record.md) | Work orders and pass documents are rendered from records that show their evidence | It extends WO-354's forms |
| [WO-358](../../work-orders/WO-358-a-completion-command-takes-its-actor-and-its-verdict-from-the-record.md) | A phase ends with one short command, and a command that keeps a blank is on a list with its reason | Two refusals in 92 runs, and 32 commands with a blank |
| [WO-359](../../work-orders/WO-359-the-existing-code-meets-the-comment-standard.md) | The existing code's comments meet the standard, with every other token unchanged | After WO-346, while no other order is open, and the operator can drop it |

Until each is released, its form is filled in by hand from
[What each document says](../../product/15-what-each-document-says.md), which
this pass wrote. WO-318 left the sequence as v1.15.0.

## Answers for the instances

Each block is pasted whole into its instance. A core session wrote it. It is
no direction of the operator's.

### For the personal instance

```text
From core's planning pass of 2026-12-15, to the personal instance.
Nothing below blocks your next order.

FROM NOW ON, until you take the release that carries WO-353:
- Run a publish exactly as the kit prints it: no cd, no pipe, no redirect,
  nothing after it. The host admits that form and reviews any other.
- If the host declines the bare command, say so in its words, give the
  command to the operator, and go on with every step that does not need it.
  Do not end the turn, although your role text still says so.

FROM NOW ON, until you take the release that carries WO-354, every pull
request has these parts, in this order, whoever writes it:
- A title of at most 90 characters, then four sentences of at most 200 each:
  Before, Now, For example, For maintainers.
- Five lists, each item one line, "None." where one is empty: Read before
  upgrading (3 at most), Check before you merge (5), What the final review
  changed (3), Not checked (5), Still open (every follow-up by its id, what it
  is and what reopens it).
- The command after the merge, one row for each criterion with its judgments,
  and the process cost last. The publish adds the gate run itself.
- A target's pull request leaves out Still open and what follows it. Copy none
  of this from an earlier pull request.

FROM NOW ON, until you take the release that carries WO-355, in code you add:
- One comment of one line, starting with its verb ("Returns", "Holds"), at the
  top of a file and above each exported declaration. None above any other
  declaration and none in a test file.
- A test title is one sentence of at most 12 words. A refusal's message starts
  with the thing that is wrong and has at most 20. No string is joined with +.

FILED IN CORE. Mark each answered when you take the release that carries it.
- 2026-12-14, WO-048, the draft publish the host refused: WO-353. Core's hook
  will run the kit's own command in place of an altered one.
- 2026-12-14, planning pass, the refutation over a stale cost table: WO-357.
  Until then run npm run meta -- --plan-cost after you commit the subject
  and before npm run plan -- refute.

READ AND NOT FILED. Your recorded route stands. Core files each one when you
record it a second time or it stops an order.
- 2026-12-14, WO-048, the briefing that offers a waiver for a criterion the
  verification met.
- 2026-12-15, WO-049, the links left to files the records step moved.
```

### For the work instance

```text
From core's planning pass of 2026-12-15, to the work instance.
Nothing below blocks your next order.

FROM NOW ON, until you take the release that carries WO-353:
- Run a publish exactly as the kit prints it: no cd, no pipe, no redirect,
  nothing after it. The host admits that form and reviews any other.
- If the host declines the bare command, say so in its words, give the
  command to the operator, and go on with every step that does not need it.
  Do not end the turn, although your role text may still say so.
- If a bare command was declined, write in your FOR-CORE file the command and
  the host's words. Core has seen a declined publish with something added
  to it and never a bare one.

FROM NOW ON, until you take the release that carries WO-354, every pull
request has these parts, in this order, whoever writes it:
- A title of at most 90 characters, then four sentences of at most 200 each:
  Before, Now, For example, For maintainers.
- Five lists, each item one line, "None." where one is empty: Read before
  upgrading (3 at most), Check before you merge (5), What the final review
  changed (3), Not checked (5), Still open (every follow-up by its id, what it
  is and what reopens it).
- The command after the merge, one row for each criterion with its judgments,
  and the process cost last. The publish adds the gate run itself.
- A target's pull request leaves out Still open and what follows it. Copy none
  of this from an earlier pull request.

FROM NOW ON, until you take the release that carries WO-355, in code you add:
- One comment of one line, starting with its verb ("Returns", "Holds"), at the
  top of a file and above each exported declaration. None above any other
  declaration and none in a test file.
- A test title is one sentence of at most 12 words. A refusal's message starts
  with the thing that is wrong and has at most 20. No string is joined with +.
```

## Declined

| What | Evidence | What reopens it |
| --- | --- | --- |
| A verbosity setting for Codex | It moved the length by a fifth, and by nothing once the parts were listed | A blind reader still tells rendered documents apart by host |
| A standing meter of how the hosts differ | One count at the fifth release answers the same question | That count finds a difference that came back |
| Rules on function size, names and structure | The best of twelve counts names the host in 130 of 173 orders, where always naming Codex is right in 128, and the blind reader named none | The count at the fifth release, or a second reader, names one |
| A form for the prose of guides and product pages | Orders of both hosts changed 13 of the 25, and this pass did not measure whether a passage shows its writer | A reader tells which host wrote a changed passage |
| A least length for a document | It asks for words and not for facts | A rendered document passes with empty texts |
| A ceiling on each form that a session can raise | The ceilings on what a role reads were raised by 31 acceptances | The operator is asked for a word on a change that is no growth |
| A kit command that replays a recorded session through the installed hooks | Product 14 §2 now asks a criterion for recorded rows | An order on delivered messages returns on the shape of the host's rows |
| The rest of the drafts WO-302, WO-304 and WO-310 | WO-354 and WO-357 take their records, and what is left is who reads them and what seals them | As [how work runs](../../product/14-how-work-runs.md#1-what-programs-read) says for each |
| Two of the instance's four entries | Each has a route that worked and stops no order | The instance records one again |

## Red tags

<!-- dotln-red-tags:start -->

```json
{
  "after": "docs/planning/passes/standard-pass-instance-returns-2026-12-13.md",
  "tags": []
}
```

<!-- dotln-red-tags:end -->

## Rules recorded

<!-- dotln-rules-recorded:start -->

```json
[
  {
    "rule": "No one can tell from a document, a comment or a command which model wrote it, in core or in any instance, and neither model's habit is the measure.",
    "document": "docs/planning/sequence.md",
    "section": "Rules in force",
    "message": {
      "sessionKey": "847432112ada47c910a660d2d060ca9fc7fe5a5fafe506aca138e4bfe24b5c2d",
      "recordedAt": "2026-12-15T19:18:06.655Z"
    },
    "captureDigest": "sha256:eddbdec3d783b6b79981b044cf21630ea2f24a68a99912fd092c92bf98a79e34"
  },
  {
    "rule": "Every document a role writes has a form that names its parts, what each part says and the most it holds, and a writer fills it in and never chooses one.",
    "document": "docs/product/15-what-each-document-says.md",
    "section": "What each document says",
    "message": {
      "sessionKey": "847432112ada47c910a660d2d060ca9fc7fe5a5fafe506aca138e4bfe24b5c2d",
      "recordedAt": "2026-12-15T19:12:35.617Z"
    },
    "captureDigest": "sha256:0896903bb0a035141e140935008018f2eb060b93a16313d49ce198f606efa886"
  },
  {
    "rule": "The kit returns each command whole, so that no session composes one.",
    "document": "docs/planning/sequence.md",
    "section": "Rules in force",
    "message": {
      "sessionKey": "847432112ada47c910a660d2d060ca9fc7fe5a5fafe506aca138e4bfe24b5c2d",
      "recordedAt": "2026-12-15T19:23:45.041Z"
    },
    "captureDigest": "sha256:0b318bf410cfd900bb9f6d7c0c404d7cc1dbcd993383a18a3cd08173f66e2d8a"
  },
  {
    "rule": "A document is rendered from a form the kit holds as data, never copied from an example, and a form grows only on the operator's word.",
    "document": "docs/product/15-what-each-document-says.md",
    "section": "How a form changes",
    "message": {
      "sessionKey": "847432112ada47c910a660d2d060ca9fc7fe5a5fafe506aca138e4bfe24b5c2d",
      "recordedAt": "2026-12-15T20:18:30.402Z"
    },
    "captureDigest": "sha256:5cd1c562aa0b4fe8e62869287f1482eebd194b3ac59e0fff83f9db1959d09d6c"
  }
]
```

<!-- dotln-rules-recorded:end -->

## Duties

| The planner's duty | Done |
| --- | --- |
| 1. Each message of the operator's is answered | Done: the criteria review read both captures against this pass |
| 2. Each claim about the code has its line or output | Done: 78 references to a file and its lines, each found at `b90d6a3e8` |
| 3. Each earlier fix has a verdict | Done, in _Earlier fixes_ |
| 4. Each failure, condition, follow-up and instance entry has a disposition | Done, in _Readings_, _Answers for the instances_ and _Declined_ |
| 5. Each control that can run ran | Done at `b90d6a3e8` where no fixture order is needed; each order's first step runs the others |
| 6. The criteria review and the refutation | Done: two review rounds with 30 findings, and one refutation with no hold and 21 known issues |
| 7. What the pass delivers is compared with what was asked | Done: the forms are in force by hand, and the kit renders nothing until the orders are released |

## Validation and cost

| Check | Result |
| --- | --- |
| The seven orders against their form | None over a limit; 1,308 to 3,568 words |
| The controls at the base | 17 rows over WO-353 to WO-358, each with the fault its order names ([the script](archive/every-document-says-what-it-holds-2026-12-15/controls-at-base.mjs)) |
| The criteria review, first round | Codex, `gpt-6.2-sol` at `max`, 0 h 13 min: 16 findings, 15 of them blocking. All held when checked, and all are taken: 13 in the seven orders, the others in the pages' links, the register and the counting script |
| The second round, over the fixes | The same worker and time: 12 of the 16 fixes held, and 14 findings came, 13 of them blocking. All held when checked. 13 are taken, and WO-355 answers one with a rule: a publish reads the gate row that the passing review bound, whatever level was set since |
| A third round | Not run: the refuter read the criteria as they stood after the second |
| The refutation | [Receipt 078](../refutations/2026-12-15-planning-e353a4bd21c35d57-078.md), `claude-opus-5-5`, 0 h 11 min: no hold and 21 known issues. Four are repaired in WO-353, WO-356 and WO-359 and bound to their findings; the planner alone read those repairs. The other 17 stand on the order map with what answers or reopens them |
| Suites | The plan check names 22 that the Preflight fields of WO-353 to WO-358 leave out. The judged text stays, since each order's complete run holds them all |
| Private terms | 0 lines in refuse mode and 0 in context mode, over 39 changed files |
| The document gate | Runs on the last commit, and the pull request opens only after it is green |
| Workers | 19 uses of the cap of 20 |
| Tokens | 46,142,762 in the first session and about 68 million in the second, from the host's transcripts |
| Time | 2 h 11 min to measure and to write the seven orders, 57 min for two reviews and their 30 faults, and 33 min for the refutation, its repairs and the close. The faults were claims written before their check, the class that WO-357 ends |
