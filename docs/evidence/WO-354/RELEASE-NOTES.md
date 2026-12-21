## Release overview

**Before** A pull request could list five outstanding decisions without saying what any of them meant.

**Now** Each follow-up has its own entry with a decision ID, a description and the condition for reopening it.

**For example** The WO-999 fixture submits 201 characters for Before and receives “publication.before exceeds 200 characters”.

## Read before upgrading

- **Final reviews opened before the update** Finish them with their version 1 records and hand-written files.
- **New final reviews** Fill in publication and run npm run release -- render WO-NNN with the order number before the document gate.
- **The npm run reader command is gone.** Remove it from local scripts and use the forms in product guide 15.

## Substantive changes

- **Final review** Completion lists all publication field errors together and refuses an omitted follow-up.
- **Publishing** A change to a reviewed sentence stops the publish before the pull request opens.
- **Document checks** Each increase to a form requires its own recorded operator rule.
- **Kit exports** The kit carries the forms and the guide that explains them.

## Progressive polish

- Publication stops printing the last five merged titles.
- Historical examples move beside their original evidence.

## Evidence and compatibility

[WO-354](../../work-orders/WO-354-a-pull-request-and-its-release-notes-are-rendered-from-what-the-reviewer-recorded.md) targets v1.18.0 with @dotln/skeleton 0.108.0. The executor’s complete review run passed all 45 groups with 122 fresh tasks.

**Not checked**

- **Independent verification and final review are pending.** This executor preview cannot report their judgments or final changes.
