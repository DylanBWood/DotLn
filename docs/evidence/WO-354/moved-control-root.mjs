// WO-354 F2. An instance that keeps its control records outside docs/control
// cannot open a final review once it takes this change. Where its owner moves
// the new file to the place that the review names, the next update is refused.
//
//   node docs/evidence/WO-354/moved-control-root.mjs
//
// Needs built packages (npm run build) and the tag v1.17.0. Exits 1 while the
// defect stands, and 0 once both layouts open the review and take the next
// update. Copied to the same path in a built checkout of v1.17.0 it shows what
// main does: both layouts do both.
//
// Where the inputs come from: the tag v1.17.0 is built here and exports each
// instance, with its first order, WO-001. The owner moves the control folder
// with the steps that product 07 gives beside `roots`: the folder, the setting
// and the mark in .gitattributes. The update comes from the suites' committed
// copy of the working files, so an uncommitted repair is tested too. The
// suites' record writer writes the two phase records, and the kit's own
// commands write the rest.
import { appendFileSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import {
  configureRepository,
  git,
  linkInstall,
  repository,
  run,
  scratch,
  source,
} from "../../../scripts/lib/launchpad-fixture.mjs";

const env = { ...process.env };
for (const key of Object.keys(env))
  if (/^(?:CODEX|CLAUDE|COPILOT|DOTLN|GIT_)/u.test(key)) delete env[key];
const actor = [
  ["--harness", "human"],
  ["--harness-version", "not-applicable"],
  ["--model", "human"],
  ["--effort", "unknown"],
  ["--source", "operator-attested"],
].flat();
const must = (label, result) => {
  if (result.status !== 0)
    throw new Error(`${label} failed: ${result.stderr}${result.stdout}`);
};

const last = join(scratch, "last-release");
git(scratch, ["clone", "-q", "--shared", "--no-checkout", repository, last]);
git(last, ["checkout", "-q", "v1.17.0"]);
linkInstall(last);
must(
  "the build",
  run(process.execPath, ["scripts/build.mjs"], { cwd: last, env }),
);

/** Takes this change in an instance of v1.17.0, opens its final review and
 * takes the next update. */
function review(name, control) {
  const root = join(scratch, name);
  const node = (...args) => run(process.execPath, args, { cwd: root, env });
  const resume = (...args) => node("scripts/resume.mjs", ...args);
  const record = (choices, ...args) =>
    must(
      `the record for ${args[0]}`,
      node(
        join(last, "scripts/lib/phase-result-fixture.mjs"),
        "--resume",
        join(root, "scripts/resume.mjs"),
        "--with",
        JSON.stringify(choices),
        "--",
        ...args,
      ),
    );
  const commit = (message) => {
    git(root, ["add", "-A"]);
    git(root, [
      "-c",
      "maintenance.auto=false",
      "commit",
      "-q",
      "--allow-empty",
      "-m",
      message,
    ]);
  };

  must(
    "the export",
    run(
      process.execPath,
      [join(last, "scripts/launchpad.mjs"), "export", root],
      { cwd: scratch, env },
    ),
  );
  configureRepository(root);
  // The export links its own packages. The install links them again.
  rmSync(join(root, "node_modules"), { recursive: true, force: true });
  linkInstall(root);
  commit("chore: the exported launchpad");
  if (control) {
    mkdirSync(dirname(join(root, control)), { recursive: true });
    git(root, ["mv", "docs/control", control]);
    writeFileSync(
      join(root, "dotln.config.json"),
      `${JSON.stringify({ version: 1, roots: { control } }, null, 2)}\n`,
    );
    appendFileSync(
      join(root, ".gitattributes"),
      `${control}/** dotln-documentation\n`,
    );
    appendFileSync(join(root, ".gitignore"), `\n/${control}/local/\n`);
    commit("chore: keep the control records elsewhere");
  }
  const order = "docs/work-orders/WO-001-environment-truth.md";
  must("activate", resume("activate", "WO-001", order));
  const unmet = { judgment: "unmet", evidence: ["No inspection ran here."] };
  record(
    { criteria: { 1: unmet, 2: unmet, 3: unmet, 4: unmet, 5: unmet } },
    "implementation-ready",
    ...actor,
  );
  commit("docs: the order's handoff");
  must("implementation-ready", resume("implementation-ready", ...actor));
  must("verify", resume("verify"));
  record({}, "verification-result", "pass", ...actor);
  must("the pass", resume("verification-result", "pass", ...actor));
  commit("docs: the order is verified");

  const update = () =>
    run(
      process.execPath,
      [join(source, "scripts/launchpad.mjs"), "export", "--update", root],
      { cwd: source, env },
    );
  const tell = (label, result) => {
    console.log(
      `control records in ${control ?? "docs/control"}: ${label} -> exit ${result.status}`,
    );
    const error = result.stderr
      .split("\n")
      .find((line) => line.startsWith("error:"));
    if (error) console.log(`  ${error}`);
    return result.status === 0;
  };
  must("the update", update());
  commit("chore: take the update");
  const opened = tell("resume final-review", resume("final-review"));
  if (!opened && control) {
    // The owner puts the new file where the command looks for it.
    git(root, ["mv", "docs/control/document-forms.json", control]);
    commit("chore: move the file of forms");
    tell("the same, its file moved", resume("final-review"));
  }
  commit("docs: the review is open");
  return tell("the next update", update()) && opened;
}

if (!review("default-layout")) throw new Error("the default layout failed");
process.exitCode = review("moved-control", "records/state") ? 0 : 1;
