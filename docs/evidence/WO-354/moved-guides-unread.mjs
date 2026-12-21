// WO-354 VER-002 F1. An instance that names its own document root takes this
// change's update. The update moves the kit's guides to that root, and the
// installed role texts still tell the planner, the verifier and the reviewer
// to read them in docs/. The instance's own check of those reads fails then.
// Its document gate reports that as advice, and refuses where the owner set
// the stop gate-harness-context to refuse.
//
//   node docs/evidence/WO-354/moved-guides-unread.mjs
//
// Needs built packages (npm run build) and the tag v1.17.0. Exits 1 while the
// defect stands, and 0 once the update leaves no read unresolved that resolved
// before it. Copied to the same path in a built checkout of v1.17.0 it shows
// what main does: no layout loses a read.
//
// Where the inputs come from: the tag v1.17.0 is built here, exports each
// instance and gives it its own update. The owner follows product 07 beside
// `roots`: the setting, their own documents in the named folder and the mark
// in .gitattributes. The guides stay where v1.17.0 writes them, which is the
// only place from which its update takes them. The next update comes from the
// suites' committed copy of the working files, so an uncommitted repair is
// tested too.
import {
  appendFileSync,
  mkdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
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

/** Takes v1.17.0's update and then the next one in an instance whose owner
 * keeps the documents under `from` in `to`. Returns the reads that resolved
 * before the next update and no longer do. */
function lostReads({ name, roots, from, to }) {
  const root = join(scratch, name);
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
  const update = (kit) =>
    must(
      "the update",
      run(
        process.execPath,
        [join(kit, "scripts/launchpad.mjs"), "export", "--update", root],
        { cwd: kit, env },
      ),
    );
  // The check names each read by its line, which an update can shift.
  const unresolved = (label) => {
    const result = run(
      process.execPath,
      ["scripts/harness-context.mjs", "--check"],
      { cwd: root, env },
    );
    const reads = result.stderr
      .split("\n")
      .map((line) => /\((\S+)\): (Unresolved required .+)$/u.exec(line))
      .filter(Boolean)
      .map(([, role, read]) => `${role}: ${read}`);
    console.log(
      `${name}: ${label}: harness-context --check -> exit ${result.status}, ${reads.length} unresolved`,
    );
    return new Set(reads);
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
  if (roots) {
    const kit = new Set(
      JSON.parse(
        readFileSync(join(root, "KIT-MANIFEST.json"), "utf8"),
      ).files.map((entry) => entry.path),
    );
    for (const path of git(root, ["ls-files", from]).stdout.trim().split("\n"))
      if (!kit.has(path)) {
        const moved = to + path.slice(from.length);
        mkdirSync(dirname(join(root, moved)), { recursive: true });
        git(root, ["mv", path, moved]);
      }
    writeFileSync(
      join(root, "dotln.config.json"),
      `${JSON.stringify({ version: 1, roots }, null, 2)}\n`,
    );
    appendFileSync(
      join(root, ".gitattributes"),
      `${to}/** dotln-documentation\n`,
    );
    commit("chore: keep our documents elsewhere");
  }
  update(last);
  commit("chore: take v1.17.0's update");
  const before = unresolved("after v1.17.0's update");
  update(source);
  commit("chore: take the next update");
  const lost = [...unresolved("after the next update")].filter(
    (read) => !before.has(read),
  );
  for (const read of lost) console.log(`  lost: ${read}`);
  return lost.length;
}

const layouts = [
  { name: "the-default-layout" },
  {
    name: "product-in-handbook",
    roots: { product: "handbook" },
    from: "docs/product",
    to: "handbook",
  },
  {
    name: "docs-in-records",
    roots: { docs: "records" },
    from: "docs",
    to: "records",
  },
];
const failed = layouts.filter((layout) => lostReads(layout));
console.log(
  failed.length
    ? `\nThe update moves guides that role texts name at their earlier place: ${failed.map((layout) => layout.name).join(", ")}.`
    : "\nThe update loses no read that a role text names.",
);
process.exitCode = failed.length ? 1 : 0;
