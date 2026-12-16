#!/usr/bin/env bash
# A change to py/tally must come with a line in py/CHANGELOG.md.
# Compares the commits on this branch with a base ref (default: origin/main).
#   ./scripts/check-changelog.sh [base-ref]
set -euo pipefail
cd "$(dirname "$0")/.."

base="${1:-origin/main}"
from="$(git merge-base "$base" HEAD 2>/dev/null || git rev-parse "$base")"
changed="$(git diff --name-only "$from" HEAD)"

if ! grep -q '^py/tally/' <<<"$changed"; then
  echo "No committed changes to py/tally since $base: nothing to check."
  exit 0
fi
if grep -qx 'py/CHANGELOG.md' <<<"$changed"; then
  echo "py/CHANGELOG.md was updated."
  exit 0
fi
echo "::error file=py/CHANGELOG.md::py/tally changed but py/CHANGELOG.md did not. Add one line at the top of its list describing the change."
exit 1
