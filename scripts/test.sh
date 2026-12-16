#!/usr/bin/env bash
# Runs the tests: all of them, or only the test files given as arguments.
#   ./scripts/test.sh
#   ./scripts/test.sh src/text.test.ts py/tests/test_report.py
set -euo pipefail
cd "$(dirname "$0")/.."
# No __pycache__ in the working tree: whatever a test run leaves behind gets committed.
export PYTHONDONTWRITEBYTECODE=1

ts=()
py=()
if [ "$#" -eq 0 ]; then
  while IFS= read -r file; do ts+=("$file"); done < <(find src -name '*.test.ts' | sort)
  while IFS= read -r file; do py+=("$file"); done < <(find py/tests -name 'test_*.py' | sort)
else
  for file in "$@"; do
    case "$file" in
      *.test.ts) ts+=("$file") ;;
      *test_*.py) py+=("$file") ;;
      *) echo "not a test file: $file" >&2; exit 2 ;;
    esac
  done
fi

if [ "${#ts[@]}" -gt 0 ]; then
  node --test "${ts[@]}"
fi
for file in ${py[@]+"${py[@]}"}; do
  module="$(basename "$file" .py)"
  (cd py && python3 -m unittest "tests.$module")
done
