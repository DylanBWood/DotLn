// Checks the frozen paths against the four spellings in the order.
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";

const root = process.argv[2] ?? process.cwd();
const paths = readFileSync(new URL("style-paths.txt", import.meta.url), "utf8")
  .trim()
  .split("\n");
if (new Set(paths).size !== 26) throw new Error("expected 26 paths");
for (const file of paths) {
  const target = join(root, file);
  if (!existsSync(target)) {
    if (
      [
        "scripts/lib/reader-profiles.mjs",
        "scripts/reader.mjs",
        "scripts/test-reader-fixture.mjs",
        "scripts/test-reader.mjs",
      ].includes(file)
    )
      continue;
    throw new Error(`${file} is missing`);
  }
  if (
    /reader-profiles|npm run reader|scripts\/reader\.mjs|publication\/examples/u.test(
      readFileSync(target, "utf8"),
    )
  ) {
    console.error(`${file} still names a removed surface`);
    process.exitCode = 1;
  }
}
if (!process.exitCode) console.log("26 paths checked, no references");
