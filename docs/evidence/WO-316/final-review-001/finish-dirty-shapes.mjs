// Final-review probe for WO-316 criterion 2: dirty shapes VER-001 did not
// try, and the large listing it named as not run. Calls finishUpdate, the
// function the CLI runs, on minimal `main` checkouts, then the CLI itself for
// the large listing. Usage: node finish-dirty-shapes.mjs <worktree> <scratch>
import { execFileSync, spawnSync } from "node:child_process";
import {
  mkdirSync,
  mkdtempSync,
  realpathSync,
  rmSync,
  symlinkSync,
  unlinkSync,
  writeFileSync,
} from "node:fs";
import { join } from "node:path";
import { pathToFileURL } from "node:url";

const [worktree, scratch] = process.argv.slice(2);
const { finishUpdate } = await import(
  pathToFileURL(join(worktree, "scripts/launchpad.mjs")).href
);
const opening = "update --finish requires a clean tree; checkout is dirty\n";
const remedy =
  "Commit, move or remove the listed paths, then run the same command again.";
const checks = [];
const check = (name, ok, detail = "") => {
  checks.push(ok);
  console.log(`${ok ? "ok  " : "FAIL"} ${name}${ok ? "" : ` :: ${detail}`}`);
};
const git = (cwd, ...args) =>
  execFileSync(
    "git",
    [
      "-C",
      cwd,
      "-c",
      "user.name=Fixture",
      "-c",
      "user.email=fixture@example.invalid",
      ...args,
    ],
    {
      encoding: "utf8",
      stdio: ["ignore", "pipe", "pipe"],
      maxBuffer: 64 << 20,
    },
  );
const checkout = (name) => {
  const root = realpathSync(mkdtempSync(join(scratch, `finish-${name}-`)));
  execFileSync("git", ["init", "--quiet", "-b", "main", root]);
  writeFileSync(join(root, "a.txt"), "one\n");
  writeFileSync(join(root, ".gitignore"), "ignored/\n");
  git(root, "add", "-A");
  git(root, "commit", "-qm", "Base");
  return root;
};
const refusal = (root) => {
  try {
    finishUpdate(root, () => {});
    return null;
  } catch (error) {
    return error.message;
  }
};
// The refusal is the opening, Git's own porcelain bytes and the remedy, with
// one line per status entry, and the checkout's commit is where it was.
const judge = (name, root, entries) => {
  const head = git(root, "rev-parse", "HEAD");
  const status = git(root, "status", "--porcelain", "--untracked-files=all");
  const message = refusal(root);
  check(
    `${name}: refuses with the opening, Git's status bytes and the remedy`,
    message === `${opening}${status}${remedy}`,
    JSON.stringify(message?.slice(0, 400)),
  );
  check(
    `${name}: one line per entry (${entries})`,
    message?.split("\n").length === entries + 2,
    String(message?.split("\n").length),
  );
  check(`${name}: main has not moved`, git(root, "rev-parse", "HEAD") === head);
  return message;
};
const roots = [];
try {
  // 1. A name holding a line break and one holding a double quote.
  let root = checkout("names");
  roots.push(root);
  writeFileSync(join(root, "line\nbreak.txt"), "x\n");
  writeFileSync(join(root, 'quo"te.txt'), "x\n");
  const named = judge("line break and quote in names", root, 2);
  check(
    "line break and quote in names: Git escapes the break inside one line",
    named?.includes('?? "line\\nbreak.txt"\n') &&
      named?.includes('?? "quo\\"te.txt"\n'),
    JSON.stringify(named),
  );

  // 2. Staged and unstaged edits of one file.
  root = checkout("staged-unstaged");
  roots.push(root);
  writeFileSync(join(root, "a.txt"), "two\n");
  git(root, "add", "a.txt");
  writeFileSync(join(root, "a.txt"), "three\n");
  const both = judge("staged and unstaged edit", root, 1);
  check("staged and unstaged edit: MM a.txt", both?.includes("\nMM a.txt\n"));

  // 3. An unmerged path left by a conflicted merge on main.
  root = checkout("unmerged");
  roots.push(root);
  git(root, "switch", "-qc", "side");
  writeFileSync(join(root, "a.txt"), "side\n");
  git(root, "commit", "-qam", "Side");
  git(root, "switch", "-q", "main");
  writeFileSync(join(root, "a.txt"), "main\n");
  git(root, "commit", "-qam", "Main");
  spawnSync("git", ["-C", root, "merge", "-q", "side"], { stdio: "ignore" });
  const unmerged = judge("unmerged path", root, 1);
  check("unmerged path: UU a.txt", unmerged?.includes("\nUU a.txt\n"));

  // 4. An untracked directory lists each file in it.
  root = checkout("directory");
  roots.push(root);
  mkdirSync(join(root, "new/deep"), { recursive: true });
  for (const file of ["new/1.txt", "new/2.txt", "new/deep/3.txt"])
    writeFileSync(join(root, file), "x\n");
  const directory = judge("untracked directory", root, 3);
  check(
    "untracked directory: each file is named",
    ["?? new/1.txt", "?? new/2.txt", "?? new/deep/3.txt"].every((line) =>
      directory?.includes(`\n${line}\n`),
    ),
  );

  // 5. A tracked file replaced by a symlink.
  root = checkout("typechange");
  roots.push(root);
  unlinkSync(join(root, "a.txt"));
  symlinkSync(".gitignore", join(root, "a.txt"));
  const typed = judge("type change", root, 1);
  check("type change:  T a.txt", typed?.includes("\n T a.txt\n"));

  // 6. Only an ignored file: Git lists nothing, so the dirty refusal does not
  // fire (the base's rule, unchanged); this bare fixture then stops later.
  root = checkout("ignored");
  roots.push(root);
  mkdirSync(join(root, "ignored"));
  writeFileSync(join(root, "ignored/file.txt"), "x\n");
  const ignored = refusal(root);
  check(
    "ignored file only: no dirty refusal",
    ignored !== null && !ignored.startsWith(opening.trimEnd()),
    JSON.stringify(ignored?.slice(0, 200)),
  );

  // 7. A large listing: 20,000 untracked files.
  root = checkout("large");
  roots.push(root);
  const count = 20000;
  for (let directory = 0; directory < 100; directory++) {
    mkdirSync(join(root, `bulk-${String(directory).padStart(3, "0")}`));
    for (let file = 0; file < count / 100; file++)
      writeFileSync(
        join(
          root,
          `bulk-${String(directory).padStart(3, "0")}`,
          `untracked-working-file-${String(file).padStart(4, "0")}.txt`,
        ),
        "",
      );
  }
  const started = Date.now();
  const large = judge("large listing", root, count);
  console.log(
    `     large listing: ${Buffer.byteLength(large ?? "")} bytes in ${Date.now() - started} ms`,
  );
  // The command itself, its stderr read through a pipe as a session reads it.
  const cli = spawnSync(
    process.execPath,
    [join(worktree, "scripts/launchpad.mjs"), "update", "--finish"],
    { cwd: root, encoding: "utf8", maxBuffer: 64 << 20 },
  );
  check("large listing: the command exits 1", cli.status === 1, cli.status);
  check(
    "large listing: the command prints every path and the remedy last",
    cli.stderr === `error: ${large}\n`,
    `${cli.stderr.length} bytes; tail ${JSON.stringify(cli.stderr.slice(-120))}`,
  );
} finally {
  for (const root of roots) rmSync(root, { recursive: true, force: true });
}
const failed = checks.filter((ok) => !ok).length;
console.log(`${checks.length - failed} of ${checks.length} checks passed`);
process.exit(failed ? 1 : 0);
