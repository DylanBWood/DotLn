import { spawnSync } from "node:child_process";
import { createHash, randomUUID } from "node:crypto";
import {
  lstatSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  renameSync,
  writeFileSync,
} from "node:fs";
import { dirname, join, resolve } from "node:path";
import { removeTemporaryPath } from "./temporary-roots.mjs";

const reserve = ".runtime/review-package-cache";

// npm can install a locked archive offline by its SRI digest alone. Copy only
// bytes verified against this checkout's public lock, never package files or
// settings from the mutable installation.
function copyLockedArchives(root, source, destination) {
  const lock = JSON.parse(
    readFileSync(join(root, "package-lock.json"), "utf8"),
  );
  let copied = 0;
  for (const entry of Object.values(lock.packages ?? {})) {
    if (!entry.resolved?.startsWith("https://registry.npmjs.org/")) continue;
    const digest = /^sha512-([A-Za-z0-9+/]{86}==)$/u.exec(
      entry.integrity ?? "",
    )?.[1];
    if (!digest) continue;
    const hex = Buffer.from(digest, "base64").toString("hex");
    const relative = join(
      "_cacache",
      "content-v2",
      "sha512",
      hex.slice(0, 2),
      hex.slice(2, 4),
      hex.slice(4),
    );
    const from = join(source, relative),
      to = join(destination, relative);
    if (!lstatSync(from, { throwIfNoEntry: false })?.isFile()) continue;
    const bytes = readFileSync(from);
    if (createHash("sha512").update(bytes).digest("base64") !== digest)
      continue;
    mkdirSync(dirname(to), { recursive: true });
    const staged = to + "." + randomUUID();
    try {
      writeFileSync(staged, bytes, { flag: "wx", mode: 0o600 });
      renameSync(staged, to);
    } finally {
      removeTemporaryPath(staged, { force: true });
    }
    copied++;
  }
  return copied;
}

/** Preserve the verified archives available at build time for an offline
 * review after the active npm cache is cleared. */
export function retainReviewPackageArchives(root) {
  try {
    const cache =
      process.env.npm_config_cache ??
      spawnSync("npm", ["config", "get", "cache"], {
        cwd: root,
        encoding: "utf8",
        timeout: 5000,
        stdio: ["ignore", "pipe", "ignore"],
      }).stdout?.trim();
    return cache
      ? copyLockedArchives(root, resolve(root, cache), join(root, reserve))
      : 0;
  } catch {
    // The build itself is usable when an installation has no archive cache.
    return 0;
  }
}

export function installReviewDependencies(checkout, input) {
  const install = (extra) =>
    spawnSync(
      "npm",
      [
        "ci",
        "--offline",
        "--ignore-scripts",
        "--no-audit",
        "--no-fund",
        ...extra,
      ],
      { cwd: input, stdio: "ignore", timeout: 60_000 },
    ).status === 0;
  if (install([])) return true;
  const cache = mkdtempSync(join(dirname(input), "review-package-cache-"));
  try {
    return (
      Boolean(copyLockedArchives(input, join(checkout, reserve), cache)) &&
      install(["--cache", cache])
    );
  } catch {
    return false;
  } finally {
    removeTemporaryPath(cache, { recursive: true, force: true });
  }
}
