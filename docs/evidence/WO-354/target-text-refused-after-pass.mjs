// WO-354 F1. The final review of a target order accepts a text that the
// target's publish refuses, and nothing in that review can correct it then.
//
//   node docs/evidence/WO-354/target-text-refused-after-pass.mjs
//
// Exits 1 while the defect stands, and 0 once the review refuses the text
// while its record can still change. Copied to the same path in a built
// checkout of v1.17.0 it shows what main does: the corrected file publishes.
//
// Where the inputs come from: withFixture and the helpers beside it make the
// instance, its order and the target clone. The sentence `named` is a text the
// reviewer hands over, in FINAL-001.json here and in TARGET-PR.md on v1.17.0.
// The kit's own commands write everything else.
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import {
  TOOL_ROOT,
  docPath,
  docRelative,
} from "../../../scripts/lib/config.mjs";
import { write } from "../../../scripts/lib/helpers.mjs";
import * as records from "../../../scripts/lib/phase-result-fixture.mjs";
import {
  actorArgs,
  commitInstanceRecords,
  git,
  prepareFinalReview,
  publicationSetup,
  releaseSurfaces,
  withFixture,
} from "../../../scripts/lib/target-worktree-fixture.mjs";

const id = "WO-999";
const named = "VER-001 showed that one was accepted.";
const plain = "The verifier showed that one was accepted.";
const forms = docPath(TOOL_ROOT, "control", "document-forms.json");
const renders = existsSync(forms);

const show = (label, result) => {
  const lines = `${result.stderr}\n${result.stdout}`.split("\n");
  console.log(`$ ${label} -> exit ${result.status}`);
  for (const line of lines.filter((text) => /error:|Pushed/u.test(text)))
    console.log(`  ${line.slice(0, 220)}`);
  return result.status === 0;
};

let stands = true;
withFixture((f) => {
  const root = f.orderRoot;
  if (renders)
    write(
      f.main,
      docRelative(f.main, "control", "document-forms.json"),
      readFileSync(forms, "utf8"),
    );
  f.config.contributions = {
    operatorAuthor: "Fixture <fixture@example.invalid>",
  };
  f.config.repositories.target.records = "instance";
  releaseSurfaces(f);
  publicationSetup(f, { launchpadForge: true });
  f.mapClone();
  f.start();
  write(f.target, "reviewed.txt", "Reviewed change.\n");
  git(f.target, "add", "-A");
  git(
    f.target,
    "-c",
    "maintenance.auto=false",
    "commit",
    "-qm",
    "feat: add courses",
  );
  prepareFinalReview(f);

  const dir = join(root, "records/final-reviews", id);
  const body = join(dir, "TARGET-PR.md");
  const record = join(dir, "FINAL-001.json");
  const replace = (file, from, to) =>
    writeFileSync(
      file,
      readFileSync(file, "utf8").replace(from, () => to),
    );
  const render = () =>
    !renders ||
    show(
      "release render WO-999",
      f.call(root, root, "release", ["render", id]),
    );
  const pass = (choices = false) =>
    show(
      "resume final-review-result pass",
      f.resume(
        ["final-review-result", "pass", ...actorArgs],
        {},
        root,
        root,
        choices,
      ),
    );
  const publish = () =>
    show("worktree publish WO-999", f.worktree("publish", id));

  let accepted;
  if (renders) {
    const publication = {
      ...records.publicationFixture(),
      changed: [{ what: "An empty course name is refused.", why: named }],
    };
    console.log("--- the record is written; its files are not rendered yet");
    pass({ render: false, fields: { publication } });
    console.log("--- its files are rendered");
    accepted = render() && pass();
  } else {
    writeFileSync(body, `# :sparkles: Courses\n\n${named}\n`);
    accepted = pass({});
  }
  if (!accepted) {
    console.log("--- refused in time: the record is corrected");
    replace(record, named, plain);
    stands = !(render() && pass());
    commitInstanceRecords(f);
    stands ||= !publish();
    return;
  }
  commitInstanceRecords(f);
  console.log("--- accepted");
  if (publish()) {
    stands = false;
    return;
  }
  console.log("--- TARGET-PR.md is corrected");
  replace(body, named, plain);
  commitInstanceRecords(f, "docs: correct the text");
  stands = !publish();
  if (!renders) return;
  console.log("--- the record is corrected");
  replace(record, named, plain);
  render();
  pass();
});
console.log(
  stands
    ? "\nThe defect stands: the accepted text can be neither published nor corrected."
    : "\nThe text was refused or corrected in time.",
);
process.exitCode = stands ? 1 : 0;
