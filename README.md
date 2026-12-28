# tally

A tiny library for adding up line items, in TypeScript (`src/`) and Python
(`py/`). It has no dependencies: Node 24 runs the TypeScript directly and
Python's standard library does the rest.

A throwaway repository for trying Gustwork by hand. Agents open pull requests
here; it will be deleted afterwards.

## Run the tests

```sh
./scripts/test.sh                      # everything
./scripts/test.sh src/text.test.ts     # some files
```

## Layout

| Path | What |
| --- | --- |
| `src/money.ts` | Formatting and parsing amounts in cents |
| `src/text.ts` | Small string helpers |
| `src/percent.ts` | Converting between ratios and percentages |
| `py/tally/report.py` | Totals for a list of line items |
| `py/CHANGELOG.md` | One line per change to `py/tally` |

## Functions

- `formatCents`: formats an amount in cents as `12.34`.
- `parseAmount`: parses `12.34` into cents.
- `capitalize`: uppercases the first character only.
- `initials`: takes the first letter of each word, upper-cased.
- `slugify`: turns text into a URL slug.
- `titleCase`: capitalises each word.
- `formatPercent`: formats a ratio as a percentage, e.g. `0.125` as `12.5%`.
- `parsePercent`: parses `12.5%` into a ratio, `0.125`.
