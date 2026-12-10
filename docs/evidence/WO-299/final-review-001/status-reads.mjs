// Starts the plain status command of one checkout over the root of another
// and counts each read of a gate-record file by the functions on its stack,
// so the readers the command reaches are named by what it did (the final
// review of WO-299). The same file is the preload that observes the reads.
// Usage: node status-reads.mjs <code checkout> <root>
import { spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import fs, { readdirSync } from "node:fs";
import { syncBuiltinESMExports } from "node:module";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const MARK = "status-reads ";
if (process.env.DOTLN_STATUS_READS === "observe") {
  // Preload: wrap the file read before the command's modules bind it.
  const read = fs.readFileSync;
  const chains = new Map();
  const frames = () =>
    (new Error().stack ?? "")
      .split("\n")
      .slice(3)
      .map((line) => /^\s*at (?:async )?([\w$.<>]+) \(/.exec(line)?.[1])
      .filter(Boolean)
      .slice(0, 4)
      .join(" < ");
  fs.readFileSync = function observed(path, ...rest) {
    const name = String(path);
    const kind = name.includes("/check-history/")
      ? "archive"
      : name.endsWith("/harness/checks.json")
        ? "hot index"
        : null;
    if (kind) {
      const key = `${kind}: ${frames()}`;
      const files = chains.get(key) ?? new Set();
      files.add(name);
      chains.set(key, files);
    }
    return read.call(this, path, ...rest);
  };
  syncBuiltinESMExports();
  process.on("exit", () =>
    process.stderr.write(
      `${MARK}${JSON.stringify([...chains].map(([chain, files]) => ({ chain, files: files.size })))}\n`,
    ),
  );
} else {
  const [code, root] = process.argv.slice(2);
  let archives = 0;
  try {
    archives = readdirSync(
      join(root, "docs/control/local/harness/check-history"),
    ).filter((name) => /^(?:[a-f0-9]{40,64}|legacy)\.json$/.test(name)).length;
  } catch {
    /* no archive directory */
  }
  const run = spawnSync(
    process.execPath,
    [
      "--import",
      fileURLToPath(import.meta.url),
      join(code, "scripts/resume.mjs"),
      "status",
    ],
    {
      cwd: root,
      encoding: "utf8",
      env: {
        ...process.env,
        DOTLN_LAUNCHPAD: root,
        DOTLN_STATUS_READS: "observe",
      },
      maxBuffer: 64 * 1024 * 1024,
    },
  );
  const lines = run.stderr.split("\n");
  const marked = lines.findLast((line) => line.startsWith(MARK));
  console.log(
    JSON.stringify(
      {
        exit: run.status,
        archivesInRecord: archives,
        statusBytes: run.stdout.length,
        statusSha256: createHash("sha256").update(run.stdout).digest("hex"),
        healthLine: run.stdout
          .split("\n")
          .find((line) => line.startsWith("Process health:")),
        otherErrorOutput: lines
          .filter((line) => line && !line.startsWith(MARK))
          .join("\n")
          .slice(0, 400),
        reads: marked ? JSON.parse(marked.slice(MARK.length)) : null,
      },
      null,
      1,
    ),
  );
}
