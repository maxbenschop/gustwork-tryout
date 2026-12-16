#!/usr/bin/env bash
# Every function exported from src/ must be named in README.md's "Functions" section.
set -euo pipefail
missing=0
for name in $(grep -ho "^export function [A-Za-z0-9_]*" src/*.ts | awk '{print $3}'); do
  if ! grep -q "\`$name\`" README.md; then
    echo "README.md doesn't list \`$name\`: add it under \"## Functions\"." >&2
    missing=1
  fi
done
exit $missing
