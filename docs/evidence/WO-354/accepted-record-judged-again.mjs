// WO-354 F3. A passed final review is judged again against decisions and forms
// that change after it, while its record cannot change any more.
//
//   node docs/evidence/WO-354/accepted-record-judged-again.mjs
//
// Exits 1 while the defect stands, and 0 once each check below passes. Copied
// to the same path in a built checkout of v1.17.0 it passes: main has no forms
// file, so the two cases that board a follow-up run there.
//
// Where the inputs come from: withFixture and the helpers beside it make the
// launchpad, its order and its origin. The follow-up is a decision a session
// boards after the pass, the first route of product 07 for feedback on a
// reviewed pull request. The shorter form is a planning pass's cut of one part
// in docs/control/document-forms.json, which page 15 lets pass. The kit's own
// commands write everything else.
import { existsSync, readFileSync } from "node:fs";
import { spawnSync } from "node:child_process";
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
  publicationSetup,
  releaseSurfaces,
  withFixture,
} from "../../../scripts/lib/target-worktree-fixture.mjs";

const id = "WO-999";
const forms = docPath(TOOL_ROOT, "control", "document-forms.json");
const renders = existsSync(forms);
const reviews = `docs/final-reviews/${id}`;
const followup = {
  id: `${id}-D001`,
  date: "2026-12-20",
  dispatch: "resume: final review; feedback after the pass",
  decision: "The course list has no empty state; the order merges without it.",
  evidence: ["The operator read the pull request."],
  rejected: [],
  followup: "Say what an empty course list shows.",
  reopenWhen: "A person meets an empty list.",
};

let failures = 0;
/** The document gate's own rule for a stored pull request. */
const check = (f, checkout, label, ...args) => {
  const result = f.call(checkout, checkout, "release", [
    "check-surfaces",
    ...args,
  ]);
  const line = result.stdout
    .split("\n")
    .find((text) => text.includes("github-body-profile"));
  if (!line?.startsWith("PASS")) failures += 1;
  console.log(`${label}\n  ${(line ?? result.stderr).split(";")[0]}`);
};
const commit = (checkout, message) => {
  git(checkout, "add", "-A");
  git(checkout, "-c", "maintenance.auto=false", "commit", "-qm", message);
};
const merge = (f, branch) =>
  git(
    f.main,
    "-c",
    "maintenance.auto=false",
    "merge",
    "--no-ff",
    "-qm",
    `Merge ${branch}`,
    branch,
  );
const board = (checkout) => {
  write(
    checkout,
    `docs/evidence/${id}/decisions.md`,
    `# ${id} decisions\n\n## ${followup.id} — Board the empty course list\n\n\`\`\`json\n${JSON.stringify(followup, null, 2)}\n\`\`\`\n`,
  );
  commit(checkout, "docs: board a follow-up");
};

/** An order whose final review passed, with its records committed. */
const reviewed = (then) =>
  withFixture(
    (f) => {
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
      releaseSurfaces(f);
      write(
        f.main,
        f.order,
        `# ${id} — publication fixture, v0.1.0\n\n**Model:** any.\n**Effort:** executor any; verifier any; reviewer any.\n\n**Objective:** Publish the fixture.\n`,
      );
      publicationSetup(f, { launchpadForge: true });
      f.start();
      for (const args of [
        ["implementation-ready", ...actorArgs],
        ["verify"],
        ["verification-result", "pass", ...actorArgs],
        ["final-review"],
      ])
        f.ok(f.resume(args, {}, root));
      if (!renders) {
        write(root, `${reviews}/PR.md`, "# :sparkles: Courses\n\nCourses.\n");
        write(
          root,
          `${reviews}/RELEASE-NOTES.md`,
          [
            "Release overview",
            "Read before upgrading",
            "Substantive changes",
            "Progressive polish",
            "Evidence and compatibility",
          ]
            .map((heading) => `## ${heading}\n\nCourses.\n`)
            .join("\n"),
        );
      }
      f.ok(f.resume(["final-review-result", "pass", ...actorArgs], {}, root));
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
      commitInstanceRecords(f);
      then(f, root);
    },
    { selfOrder: true, roots: defaultRoots() },
  );

reviewed((f, root) => {
  check(f, root, "after the pass, nothing changed", "--local");
  board(root);
  check(f, root, "a follow-up boarded before the publish", "--local");
});
reviewed((f, root) => {
  f.ok(f.worktree("publish", id));
  board(root);
  merge(f, "wo-999");
  check(
    f,
    f.main,
    "a follow-up boarded after the publish, then the merge",
    "--committed",
    id,
  );
});
if (renders)
  reviewed((f) => {
    f.ok(f.worktree("publish", id));
    const planning = "planning/2026-12-20-shorter";
    git(f.main, "switch", "-qc", planning);
    const file = docRelative(f.main, "control", "document-forms.json");
    const shorter = JSON.parse(readFileSync(join(f.main, file), "utf8"));
    shorter["Pull request"] = shorter["Pull request"].filter(
      (part) => part.id !== "example",
    );
    write(f.main, file, `${JSON.stringify(shorter, null, 2)}\n`);
    commit(f.main, "docs: cut a part of the form");
    git(f.main, "switch", "-q", "main");
    merge(f, planning);
    merge(f, "wo-999");
    check(
      f,
      f.main,
      "a part cut from the form between the publish and the merge",
      "--committed",
      id,
    );
  });
console.log(
  failures
    ? `\nThe defect stands: ${failures} of the checks above refuse an accepted record.`
    : "\nEvery check above takes the accepted record as it stands.",
);
process.exitCode = failures ? 1 : 0;
