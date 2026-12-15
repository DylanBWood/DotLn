#!/bin/zsh
# WO-318 VER-003: build a runnable copy of the candidate's sources in scratch,
# read-only toward the checkout. The procedure of ver-001/main-copy.zsh, with
# its `modules` variable renamed: zsh's parameter module makes that name
# read-only, so the earlier script stops at its first assignment.
#   candidate-copy.zsh <checkout> <worktree-with-node_modules> <destination>
set -eu
src=$1 deps=$2 dest=$3
mkdir -p "$dest/packages" "$dest/node_modules/@dotln" "$dest/.claude" "$dest/.runtime"
rsync -a --exclude node_modules "$src/scripts" "$dest/"
for p in "$src"/packages/*(/); do rsync -a --exclude node_modules "$p" "$dest/packages/"; done
cp "$src/package.json" "$dest/"
rsync -a "$src/.claude/hooks" "$dest/.claude/"
cp "$src/.claude/harness-manifest.json" "$dest/.claude/"
rsync -a "$src/.runtime/harness" "$dest/.runtime/"
for e in "$deps"/node_modules/*(DN); do
  [[ ${e:t} == @dotln ]] || ln -s "$e" "$dest/node_modules/${e:t}"
done
for p in "$dest"/packages/*(/); do ln -s "../../packages/${p:t}" "$dest/node_modules/@dotln/${p:t}"; done
