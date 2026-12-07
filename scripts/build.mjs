#!/usr/bin/env node
import {
  createFixtureRoot,
  removeTemporaryPath as rmSync,
} from "./lib/temporary-roots.mjs";
import { TOOL_ROOT } from "./lib/config.mjs";
import { isKitRoot } from "../packages/skeleton/src/runtime-inputs.mjs";
import { recordBuildFreshness } from "./lib/build-freshness.mjs";
import { retainReviewPackageArchives } from "./lib/review-dependencies.mjs";
import { isMainModule } from "./lib/paths.mjs";
import { spawnSync } from "node:child_process";
import {
  chmodSync,
  cpSync,
  existsSync,
  lstatSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  renameSync,
  symlinkSync,
  unlinkSync,
} from "node:fs";
import { dirname, join } from "node:path";

const root = TOOL_ROOT;

/** Enumerate before publication so a stale output or symlink cannot redirect a
 * write outside the build tree. TypeScript emits only regular files/directories.
 */
function buildFiles(directory, base = "") {
  if (!existsSync(directory)) return [];
  if (
    !lstatSync(directory).isDirectory() ||
    lstatSync(directory).isSymbolicLink()
  )
    throw new Error("Build output must be a regular directory");
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const path = join(base, entry.name);
    if (entry.isSymbolicLink())
      throw new Error("Build output must not contain symlinks");
    if (entry.isDirectory())
      return buildFiles(join(directory, entry.name), path);
    if (!entry.isFile())
      throw new Error("Build output must contain regular files");
    return [path];
  });
}

/** Publish complete files with Node's rename, keeping ordinary dist paths stable.
 * Running hooks use their immutable pinned snapshot, never this changing view.
 * The build barrier completes before any dependent application command starts.
 */
export function publishBuildTree(source, destination, observe = () => {}) {
  const next = buildFiles(source);
  const previous = buildFiles(destination);
  if (!existsSync(destination)) {
    renameSync(source, destination);
    return;
  }
  for (const path of next) {
    const target = join(destination, path);
    mkdirSync(dirname(target), { recursive: true });
    observe("before", path);
    renameSync(join(source, path), target);
    observe("after", path);
  }
  const current = new Set(next);
  for (const path of previous)
    if (!current.has(path)) unlinkSync(join(destination, path));
}

export function atomicBuild(repo = root, observe = () => {}) {
  mkdirSync(join(repo, ".runtime"), { recursive: true });
  const staging = createFixtureRoot(join(repo, ".runtime/build-"));
  try {
    cpSync(join(repo, "tsconfig.json"), join(staging, "tsconfig.json"));
    const names = readdirSync(join(repo, "packages")).filter((name) =>
      existsSync(join(repo, "packages", name, "tsconfig.json")),
    );
    mkdirSync(join(staging, "node_modules/@dotln"), { recursive: true });
    for (const dependency of readdirSync(join(repo, "node_modules"))) {
      if (dependency === "@dotln" || dependency === ".bin") continue;
      symlinkSync(
        join(repo, "node_modules", dependency),
        join(staging, "node_modules", dependency),
      );
    }
    // Build-free workspaces provide source modules to staged TypeScript without
    // creating compiled copies or another runtime module identity.
    for (const name of readdirSync(join(repo, "packages")).filter(
      (name) =>
        existsSync(join(repo, "packages", name, "package.json")) &&
        !existsSync(join(repo, "packages", name, "tsconfig.json")),
    )) {
      const destination = join(staging, "packages", name);
      cpSync(join(repo, "packages", name), destination, { recursive: true });
      symlinkSync(destination, join(staging, "node_modules/@dotln", name));
    }
    for (const name of names) {
      const destination = join(staging, "packages", name);
      mkdirSync(destination, { recursive: true });
      for (const file of ["package.json", "tsconfig.json"])
        cpSync(join(repo, "packages", name, file), join(destination, file));
      // Copies keep TypeScript's resolution inside the staged project graph.
      for (const directory of ["src", "test"])
        if (existsSync(join(repo, "packages", name, directory)))
          cpSync(
            join(repo, "packages", name, directory),
            join(destination, directory),
            { recursive: true },
          );
      symlinkSync(destination, join(staging, "node_modules/@dotln", name));
    }
    observe("building");
    const run = spawnSync(
      process.execPath,
      [join(repo, "node_modules/typescript/bin/tsc"), "-b", "--force"],
      { cwd: staging, encoding: "utf8", maxBuffer: 16 * 1024 * 1024 },
    );
    if (run.status !== 0)
      throw new Error(
        `Build failed (${run.status ?? run.error?.message}):\n${run.stdout ?? ""}${run.stderr ?? ""}`,
      );
    for (const name of names) {
      const source = join(staging, "packages", name, "dist");
      const destination = join(repo, "packages", name, "dist");
      if (!existsSync(source))
        throw new Error(`Build emitted no ${name} runtime`);
      // npm's bin links make a declared bin target executable at install; the
      // build writes it that way, so the runtime inventory and the snapshot
      // it names do not change between a build and an install.
      const manifest = JSON.parse(
        readFileSync(join(repo, "packages", name, "package.json"), "utf8"),
      );
      const bin =
        typeof manifest.bin === "string"
          ? [manifest.bin]
          : Object.values(manifest.bin ?? {});
      for (const target of bin) {
        const file = join(staging, "packages", name, target);
        if (!existsSync(file))
          throw new Error(`Build emitted no ${name} bin target ${target}`);
        chmodSync(file, 0o755);
      }
      observe(`before:${name}`);
      publishBuildTree(source, destination);
      observe(`after:${name}`);
    }
    // Freshness is checked before gates load generated runtime consumers.
    retainReviewPackageArchives(repo);
    recordBuildFreshness(repo);
    return names;
  } finally {
    rmSync(staging, { recursive: true, force: true });
  }
}
if (isMainModule(import.meta.url)) {
  try {
    if (isKitRoot(root)) {
      console.log("carried runtime is the build; nothing to compile");
    } else {
      console.log(
        `Built ${atomicBuild().join(", ")} with atomic file replacement; installed harness snapshots remain immutable`,
      );
      const manifestPath = join(root, ".claude/harness-manifest.json");
      if (existsSync(manifestPath)) {
        const installed = JSON.parse(readFileSync(manifestPath, "utf8"));
        if (
          installed.profiles?.some(
            (profile) => profile.profile?.runtime?.snapshot,
          )
        ) {
          const { harnessInstallation, preserveHarnessRuntime } =
            await import("./lib/harness.mjs");
          const expected = harnessInstallation();
          if (
            installed.profiles.every(
              (profile) =>
                profile.profile.runtime.snapshot === expected.runtimeSnapshot,
            )
          )
            preserveHarnessRuntime(root, expected);
        }
      }
    }
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
