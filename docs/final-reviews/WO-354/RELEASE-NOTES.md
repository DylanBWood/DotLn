## Release overview

**Before** A final reviewer wrote the pull request and the release notes by hand, and their parts, order and length differed from one order to the next.

**Now** The reviewer fills in one record, the launchpad renders both documents from it in one form, and a pass is refused while the record breaks that form.

**For example** A record that leaves the open follow-up WO-354-D062 out of Still open is refused with the line publication.open omits WO-354-D062.

## Read before upgrading

- **A final review opened before the update keeps its version 1 record.** Finish it with its hand-written PR.md and RELEASE-NOTES.md.
- **A final review opened after the update writes a version 2 record.** Fill in publication and run npm run release -- render WO-NNN before the document gate.
- **npm run reader, the reader profiles and their examples are gone.** Remove the command from local scripts and take each form from product 15.

## Substantive changes

- **Final review** A version 2 pass needs a publication that fits the forms and names every open follow-up, and its refusal lists every fault of the record at once.
- **Rendering** npm run release -- render WO-NNN writes PR.md and RELEASE-NOTES.md from the record, with the same headings each time and None. under an empty list.
- **Publishing** The publish refuses a committed request or notes that differ from what the accepted record renders to, and names the render command.
- **Private terms** The pass screens the title, the lines the order adds and its own new control record, so a refused text stops the review while it can still change.
- **Document checks** The document gate compares product 15's tables with the forms file, and a form grows only where a planning pass's rules block names the part.
- **Kit and instances** The kit carries the forms file and product 15, and an update writes them and the role texts' reads at the roots that the instance configures.
- **Naming conventions** Each repository's entry in the outward vocabulary chooses its naming checks, and core keeps its gitmoji title and its plain commit subject.
- **Style profiles** npm run reader, the reader profiles and the stop gate-reader-profiles are removed, and their examples are archived under docs/evidence/WO-191/style-profiles.

## Progressive polish

- The publish no longer prints the last 5 merged titles.
- docs/control/document-moves.json maps the 20 archived profile files to their new paths.

## Evidence and compatibility

[WO-354](../../work-orders/WO-354-a-pull-request-and-its-release-notes-are-rendered-from-what-the-reviewer-recorded.md) (v1.18.0). Verification ran npm test at 2026-12-21T01:56:45.999Z.

[VER-001](../../verifications/WO-354/VER-001.md) failed.

[VER-002](../../verifications/WO-354/VER-002.md) failed.

**Not checked**

- **A pull request opened on GitHub itself; this review's publish opens the first rendered one.** GitHub could show a whole body otherwise than its lines on the markdown endpoint.
- **An instance's own update route on a real instance: a merge of the starter, then the emit and the sync.** A conflict or an unresolved read could appear that core's route to 2 clones does not show.
- **The diffs of the test files, beyond the 3 cases that the planted faults reach.** A weakened assertion in another case would pass.
- **A target order's rendered request and records request on a real target repository.** The outward request could differ from the fixtures' on a real forge.
- **The suites as whole suites; the complete run's rows at this code identity are consumed.** A fault that only a second run shows would be missed.

[All unchecked items in the final review](FINAL-001.json)
