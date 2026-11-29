# Test libraries — last report

Generated: 2026-11-29T20:52:23.040Z

Results directory: `/tmp/test-libs-hook-wrapper-20261129`

**Summary:** 1 libraries · 0 PASS · 0 PASS_WITH_WARNINGS · 1 FAIL

This file is deleted and rewritten on every `test-libs` run.

| Library | npm | yarn | pnpm | bun | Warnings | Verdict |
| --- | --- | --- | --- | --- | --- | --- |
| @bemedev/hook-wrapper | FAIL | FAIL | FAIL | PASS | — | FAIL |

## Warnings

None.

## Failures

- `npm/install` — ./package.json import -> ERR_IMPORT_ATTRIBUTE_MISSING
  - Applies to: `@bemedev/hook-wrapper`
  - `Module "file:///private/tmp/test-libs-hook-wrapper-20261129/bemedev-hook-wrapper/work/npm/node_modules/@bemedev/hook-wrapper/package.json" needs an import attribute of "type: json"`
- `pnpm/install` — ./package.json import -> ERR_IMPORT_ATTRIBUTE_MISSING
  - Applies to: `@bemedev/hook-wrapper`
  - `Module "file:///private/tmp/test-libs-hook-wrapper-20261129/bemedev-hook-wrapper/work/pnpm/node_modules/.pnpm/@bemedev+hook-wrapper@file+..+..+..+..+..+..+tmp+test-libs-hook-wrapper-20261129+bemede_f4359b4e1032baf7fa4e97d0f3686dbe/node_modules/@bemedev/hook-wrapper/package.json" needs an import attribute of "type: json"`
- `yarn/install` — ./package.json import -> ERR_IMPORT_ATTRIBUTE_MISSING
  - Applies to: `@bemedev/hook-wrapper`
  - `Module "file:///private/tmp/test-libs-hook-wrapper-20261129/bemedev-hook-wrapper/work/yarn/node_modules/@bemedev/hook-wrapper/package.json" needs an import attribute of "type: json"`

