#!/bin/zsh
# WO-318 VER-001: build a runnable copy of a checkout's sources in scratch,
# read-only toward the checkout. Used for main (the main checkout at the
# integrated base) and for the candidate (the order's worktree).
#   main-copy.zsh <checkout> <worktree-with-node_modules> <destination>
# The copy holds scripts, packages without node_modules, package.json, the
# installed .claude hooks and manifest and the .runtime/harness snapshots;
# node_modules links each entry of the worktree's except @dotln, whose
# packages link to the copied packages.
set -eu
src=$1 modules=$2 dest=$3
mkdir -p "$dest/packages" "$dest/node_modules/@dotln" "$dest/.claude" "$dest/.runtime"
rsync -a --exclude node_modules "$src/scripts" "$dest/"
for p in "$src"/packages/*(/); do rsync -a --exclude node_modules "$p" "$dest/packages/"; done
cp "$src/package.json" "$dest/"
rsync -a "$src/.claude/hooks" "$dest/.claude/"
cp "$src/.claude/harness-manifest.json" "$dest/.claude/"
rsync -a "$src/.runtime/harness" "$dest/.runtime/"
for e in "$modules"/node_modules/*(DN); do
  [[ ${e:t} == @dotln ]] || ln -s "$e" "$dest/node_modules/${e:t}"
done
for p in "$dest"/packages/*(/); do ln -s "../../packages/${p:t}" "$dest/node_modules/@dotln/${p:t}"; done
