// WO-354 VER-002 F2. The final review accepts a text that the launchpad's own
// publish refuses, and nothing in that review can correct it then. VER-001 F1
// was the same fault in the texts that a target shows. Two cases: the request
// of a launchpad's own order, and the records request of a target order, whose
// release notes and open items the target never shows.
//
//   node docs/evidence/WO-354/own-text-refused-after-pass.mjs
//
// Needs built packages (npm run build). Exits 1 while the defect stands in a
// case, and 0 once the review refuses the text while its record can still
// change. Copied to the same path in a built checkout of v1.17.0 it shows what
// main does: in both cases the corrected PR.md publishes.
//
// Where the inputs come from: withFixture and the helpers beside it make the
// instance, its order and the target clone. The owner's list holds one refuse
// entry, an invented word. The orders' criteria do not name npm run test:docs,
// as WO-335's do not, so the pass asks for no document gate. The sentence
// `named` is a text the reviewer hands over, in FINAL-001.json here and in
// PR.md on v1.17.0. The kit's own commands write everything else.
import { spawnSync } from "node:child_process";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import {
  TOOL_ROOT,
  defaultRoots,
  docPath,
  docRelative,
} from "../../../scripts/lib/config.mjs";
import { write } from "../../../scripts/lib/helpers.mjs";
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
const word = ["quor", "vex"].join("");
const named = `The ${word} course list is shown.`;
const plain = "The new course list is shown.";
const notes =
  "## Release overview\n\nCourses are shown.\n\n## Read before upgrading\n\nNone.\n\n## Substantive changes\n\n- Courses.\n\n## Progressive polish\n\nNone.\n\n## Evidence and compatibility\n\nOne order.\n";
const forms = docPath(TOOL_ROOT, "control", "document-forms.json");
const renders = existsSync(forms);

const show = (label, result) => {
  const lines = `${result.stderr}\n${result.stdout}`.split("\n");
  console.log(`$ ${label} -> exit ${result.status}`);
  for (const line of lines.filter((text) => /error:|Pushed/u.test(text)))
    console.log(`  ${line.slice(0, 220)}`);
  return result.status === 0;
};

/** Prepares what both cases share: the forms, the surfaces, the publication
 * authority and the owner's one refuse entry. */
function prepare(f) {
  if (renders)
    write(
      f.main,
      docRelative(f.main, "control", "document-forms.json"),
      readFileSync(forms, "utf8"),
    );
  f.config.contributions = {
    operatorAuthor: "Fixture <fixture@example.invalid>",
  };
  releaseSurfaces(f);
  publicationSetup(f, { launchpadForge: true });
  const terms = join(f.main, docRelative(f.main, "control", "local/terms.txt"));
  writeFileSync(
    terms,
    `${readFileSync(terms, "utf8").trimEnd()}\nrefuse: ${word}\n`,
  );
}

/** Hands the text over, records the pass and publishes the launchpad's
 * request. `place` puts the text in the record's publication, and `before`
 * runs between the pass and that publish. Returns whether the text can be
 * neither published nor corrected. */
function stands(f, { place, before = () => {} }) {
  const root = f.orderRoot;
  const directory = docRelative(root, "finalReviews", id);
  const body = join(root, directory, "PR.md");
  const record = join(root, directory, "FINAL-001.json");
  const completion = ["final-review-result", "pass", ...actorArgs];
  const replace = (file) =>
    writeFileSync(file, readFileSync(file, "utf8").replaceAll(named, plain));
  const render = () =>
    !renders ||
    show(`release render ${id}`, f.call(root, root, "release", ["render", id]));
  const pass = () =>
    show(
      "resume final-review-result pass",
      f.call(root, root, "resume", completion),
    );
  const publish = () =>
    show(`worktree publish ${id}`, f.worktree("publish", id));
  const commit = (message) => commitInstanceRecords(f, message);
  const gateRow = () =>
    f.ok(
      spawnSync(
        process.execPath,
        [
          join(TOOL_ROOT, "scripts/test-release-composition.mjs"),
          "record",
          root,
          id,
        ],
        { env: f.env, encoding: "utf8" },
      ),
    );

  // The suites' writer makes the record that the completion asks for.
  f.ok(
    spawnSync(
      process.execPath,
      [
        join(TOOL_ROOT, "scripts/lib/phase-result-fixture.mjs"),
        "--resume",
        join(root, "scripts/resume.mjs"),
        "--",
        ...completion,
      ],
      { cwd: root, env: f.env, encoding: "utf8" },
    ),
  );
  if (renders) {
    const review = JSON.parse(readFileSync(record, "utf8"));
    place(review.publication);
    writeFileSync(record, `${JSON.stringify(review, null, 2)}\n`);
  } else {
    write(root, join(directory, "PR.md"), `# :sparkles: Courses\n\n${named}\n`);
    write(root, join(directory, "RELEASE-NOTES.md"), notes);
  }
  if (!(render() && pass())) {
    console.log("--- refused in time: the record is corrected");
    replace(record);
    if (!(render() && pass())) return true;
    before({ commit, publish, gateRow });
    commit();
    return !publish();
  }
  console.log("--- accepted");
  before({ commit, publish, gateRow });
  commit();
  if (publish()) return false;
  console.log("--- PR.md is corrected");
  replace(body);
  commit("docs: correct the text");
  const refused = !publish();
  if (!renders) return refused;
  console.log("--- the record is corrected");
  replace(record);
  render();
  pass();
  const status = JSON.parse(
    f.call(root, root, "resume", ["status", "--json"]).stdout,
  );
  console.log(
    `--- phase ${status.phase}; legal next: ${status.legalNextActions.join(", ")}`,
  );
  return refused;
}

const cases = {
  "the request of a launchpad's own order": () => {
    let result;
    withFixture(
      (f) => {
        write(
          f.main,
          f.order,
          `# ${id} — publication fixture, v0.1.0\n\n**Model:** any.\n**Effort:** executor any; verifier any; reviewer any.\n\n**Objective:** Publish the fixture.\n`,
        );
        prepare(f);
        f.start();
        for (const args of [
          ["implementation-ready", ...actorArgs],
          ["verify"],
          ["verification-result", "pass", ...actorArgs],
          ["final-review"],
        ])
          f.ok(f.resume(args, {}, f.orderRoot));
        result = stands(f, {
          place: (publication) => (publication.now = named),
          before: ({ gateRow }) => gateRow(),
        });
      },
      { selfOrder: true, roots: defaultRoots() },
    );
    return result;
  },
  "the records request of a target order": () => {
    let result;
    withFixture((f) => {
      f.config.repositories.target.records = "instance";
      prepare(f);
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
      if (!renders)
        write(
          f.orderRoot,
          docRelative(f.orderRoot, "finalReviews", id, "TARGET-PR.md"),
          "# :sparkles: Courses\n\nCourses are shown.\n",
        );
      result = stands(f, {
        place: (publication) =>
          (publication.substantive = [{ area: "Courses", change: named }]),
        // The target's own request goes out first.
        before: ({ commit, publish }) => {
          commit();
          publish();
        },
      });
    });
    return result;
  },
};

const failed = Object.entries(cases).filter(([name, run]) => {
  console.log(`\n=== ${name}`);
  return run();
});
console.log(
  failed.length
    ? `\nThe defect stands: the accepted text can be neither published nor corrected in ${failed.map(([name]) => name).join(", ")}.`
    : "\nThe text was refused or corrected in time.",
);
process.exitCode = failed.length ? 1 : 0;
