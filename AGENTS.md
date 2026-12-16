# Notes for coding agents

- No dependencies and no build step. Do not add a `package.json`, a lockfile or any package.
- TypeScript runs on Node 24 as it is. Use only erasable syntax (no enums, no parameter
  properties) and import other files with their `.ts` extension: `import { x } from "./money.ts"`.
- Tests sit next to the code: `src/foo.ts` is tested by `src/foo.test.ts` with `node:test` and
  `node:assert/strict`. Python tests are `py/tests/test_<module>.py` with `unittest`.
- Run `./scripts/test.sh` before you finish. It takes test files as arguments to run only those.
- Keep changes small: touch only the files the task names.
