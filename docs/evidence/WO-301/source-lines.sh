#!/bin/zsh
# Counts the lines the change adds to and removes from the product's source
# against a base commit: files under scripts/ and packages/<name>/src that
# are neither tests nor fixtures. An untracked file counts whole as added.
#   zsh docs/evidence/WO-301/source-lines.sh <base commit>
set -eu
cd "$(git rev-parse --show-toplevel)"
base="$1"
{
  git diff --numstat "$base" -- scripts packages
  git ls-files --others --exclude-standard -- scripts packages | while read -r file; do
    printf '%s\t0\t%s\n' "$(wc -l <"$file" | tr -d ' ')" "$file"
  done
} | awk -F'\t' '
    $3 !~ /^scripts\/|^packages\/[^\/]+\/src\// { next }
    $3 ~ /^scripts\/test-|^scripts\/fixtures\/|-fixture\.mjs$|\.test\./ { tests_add += $1; tests_del += $2; next }
    { add += $1; del += $2; printf "%6d %6d  %s\n", $1, $2, $3 }
    END {
      printf "source: %d added, %d removed, net %+d\n", add, del, add - del
      printf "tests and fixtures: %d added, %d removed, net %+d\n", tests_add, tests_del, tests_add - tests_del
    }'
