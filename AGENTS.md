# @vllnt/typescript

Public shared TypeScript presets for Node.js, libraries, React, and Next.js. The goal is a small, strict, independently installable config package with verified TypeScript 6/7 behavior.

## Agent instructions

`AGENTS.md` is the sole agent-instruction source for this repository. Do not add
`CLAUDE.md` or `.claude` content.

## Repository map

- `*.json` — published compiler presets; `base.json` owns shared defaults.
- `tests/fixtures/` — compiler contract fixtures for every preset; `flags/` holds one failing fixture, and an accepted form in `compliant.ts`, for each strictness flag `base.json` turns on besides `strict` (`strict` is checked by `--showConfig` and the TS5052 case); `react/invalid` and `nextjs/invalid` hold a `.tsx` file each preset must reject.
- `tests/integration/` — real React/Vite and Next.js builds.
- `scripts/test-utils.mjs` and `tests/configs.test.mjs` — package, compiler, and emit validation.
- `tests/documentation.test.mjs` — README and `llms.txt` contract: required sections in order, metadata, footer and ecosystem links, links, every README example and every documented diagnostic checked against the packed package.
- `.github/workflows/` — pull-request checks, canary publishing on every push to `main`, and stable releases published only from a `vX.Y.Z` tag on `main`.
- `README.md`, `CHANGELOG.md`, `llms*.txt` — public contract and migration documentation.

## Foundation

This package follows @vllnt/typescript and @vllnt/eslint-config strictly. Never turn off a tsconfig flag, add a
local rule override or ignore, or use an inline eslint config to get green. A disable comment is for one line, names
the rule and gives a reason (`// eslint-disable-next-line <rule> -- <why>`). If a rule is wrong, fix it in
@vllnt/eslint-config. `pnpm lint` and `pnpm typecheck` pass with zero warnings.

## Invariants

- Use pnpm and keep `pnpm-lock.yaml` deterministic.
- Keep `package.json` files and exports aligned with every public preset.
- Treat strictness, compiler floors, module resolution, target, and emit changes as public API changes.
- Synchronize public behavior across README, changelog, and LLM manifests.
- Do not publish, tag, merge, or announce a release without explicit maintainer instruction.
- Run `pnpm check` and `pnpm pack --dry-run` before handoff.
