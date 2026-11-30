// Probe for WO-298 final review: why the drive's second dispatch read drift.
// 1. One process imports a module URL twice with the file rewritten between.
// 2. The base checkout's harness module (main at c7f130ba9) judges the
//    candidate worktree's emitted files, as a driver that loaded the base
//    loadout would.
import { mkdtempSync, writeFileSync, rmSync } from "node:fs";
import { join } from "node:path";
import { pathToFileURL } from "node:url";

const [scratch, base, candidate] = process.argv.slice(2);
const dir = mkdtempSync(join(scratch, "esm-cache-"));
try {
  const file = join(dir, "loadout.mjs");
  writeFileSync(file, 'export const text = "before";\n');
  const first = (await import(pathToFileURL(file))).text;
  writeFileSync(file, 'export const text = "after";\n');
  const second = (await import(pathToFileURL(file))).text;
  console.log(
    `same-URL import after a rewrite: first=${first} second=${second}`,
  );
} finally {
  rmSync(dir, { recursive: true, force: true });
}
for (const [label, root] of [
  ["base module, candidate files", base],
  ["candidate module, candidate files", candidate],
]) {
  const { checkHarness, readBuildOverlay } = await import(
    pathToFileURL(join(root, "scripts/lib/harness.mjs"))
  );
  try {
    const result = checkHarness(candidate, {
      runtimeRoot: candidate,
      overlay: readBuildOverlay(candidate),
    });
    console.log(`${label}: no drift (${result.files} generated surfaces)`);
  } catch (error) {
    console.log(`${label}: ${error.message}`);
  }
}
