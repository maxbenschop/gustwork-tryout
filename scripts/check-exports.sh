#!/usr/bin/env bash
# src/index.ts must re-export every function exported from the other files in src/.
set -euo pipefail
missing=0
for f in src/*.ts; do
  case "$f" in src/index.ts|*.test.ts) continue;; esac
  for name in $(grep -ho "^export function [A-Za-z0-9_]*" "$f" | awk '{print $3}'); do
    if ! grep -Eq "[{ ,]$name[ ,}]" src/index.ts; then
      echo "src/index.ts doesn't re-export \`$name\` from $f." >&2
      missing=1
    fi
  done
done
exit $missing
