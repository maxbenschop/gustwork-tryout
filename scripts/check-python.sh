#!/usr/bin/env bash
# Checks that every Python file compiles, without writing __pycache__ into the working tree.
#   ./scripts/check-python.sh
set -euo pipefail
cd "$(dirname "$0")/.."

find py -name '*.py' -print0 | sort -z | xargs -0 python3 -c '
import sys
for path in sys.argv[1:]:
    with open(path, encoding="utf-8") as f:
        compile(f.read(), path, "exec")
'
