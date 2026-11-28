# Changelog

All notable changes to this project are documented in this file. The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project uses semantic versioning.

## [3.0.1] - 2026-11-28

Presets are unchanged from 3.0.0, and so are the peer `typescript` range (`>=6.0.2 <8`) and `engines.node` (`>=22`). This release changes package metadata and the shipped documentation.

### Added

- The README is rewritten for people and coding agents, with When to use, Install, Quick start, an API table of every export with each preset's own `compilerOptions`, Common tasks, Errors and fixes (code, message, cause and fix), Limits and gotchas, Compatibility and Links.
- `llms.txt` is rewritten: summary, when to use, install, compatibility, every preset and the `./package.json` export, the inherited strictness flags, relative links to the shipped `README.md` and `CHANGELOG.md`, and an Ecosystem block.
- The README shows how to read the installed version (`require("@vllnt/typescript/package.json").version`), that paths outside the exports map fail with `ERR_PACKAGE_PATH_NOT_EXPORTED`, and that no preset sets `noEmitOnError`, so the presets that emit write output even when `tsc` reports type errors.

### Changed

- `package.json`: `homepage` is https://oss.vllnt.com/packages/typescript, and `description` and `keywords` name what the package does and the stack.
- Repository tooling only, no effect on the package: README, `llms.txt` and packed-package tests, tests for every preset and export, type-checking of the scripts and tests, a package-contents check, a Privacy Guard workflow, publish path filters for the docs, development and integration-fixture dependency upgrades, a `minimatch` override, removal of `@types/react-dom`, pnpm 12.22.0, and the release-age rule in the package test.

### Fixed

- The README and `llms.txt` listed TS2322 for assigning `undefined` to an optional property under `exactOptionalPropertyTypes`; the code is TS2412.
- The README said that TypeScript 7 cannot disable strict mode. It can; with these presets, `strict: false` also needs `exactOptionalPropertyTypes: false` (TS5052).

## [3.0.0] - 2026-11-16

### Added

- `base.json` enables `noImplicitOverride`, `noImplicitReturns`, `noFallthroughCasesInSwitch` and `exactOptionalPropertyTypes`, so every preset inherits them. Fixtures in `tests/fixtures/flags` prove under TypeScript 6 and 7, in every preset, that each flag is active and is the only cause of its diagnostic, and that JavaScript output is the same with the flags on and off.

### Changed

- Bumped the Next.js integration fixture from 16.4.3 to 16.4.5. Next 16.4.3 is inside the range of a published security advisory (`>=16.3.0 <=16.4.4`), and Next refuses to build with it.

### Breaking

The flags add diagnostics and leave JavaScript output unchanged, but inferred declarations can differ (see the last flag below). This is a major change under the Versioning policy. See [Migrating from version 2](README.md#migrating-from-version-2).

- `noImplicitOverride`: a method that replaces a base-class method needs the `override` modifier (TS4114).
- `noImplicitReturns`: a function that returns a value on some paths must return on all of them (TS7030). Add the missing `return`, or `return undefined;`.
- `noFallthroughCasesInSwitch`: a non-empty `case` must end with `break`, `return` or `throw` (TS7029). Empty cases that share a body are unaffected.
- `exactOptionalPropertyTypes`: `prop?: T` no longer accepts an explicit `undefined` (TS2375, TS2379, TS2322). Write `prop?: T | undefined`, or leave the key out.
- Declaration emit under `exactOptionalPropertyTypes`: the `.d.ts` that TypeScript infers can differ. For example, an inferred `count?: number | undefined` is emitted as `count?: number`. Libraries that publish declarations should compare their `.d.ts` output when upgrading.
- To adopt them one at a time, set a flag to `false` in your own `compilerOptions` after `extends`.

## [2.0.1] - 2026-11-16

### Changed

- Clarified standalone preset usage and release channels; retained `llms.txt` as the maintained LLM index and removed `llms-full.txt` from the repository and package contents.
- Corrected the documented Next.js and React integration versions and the development pnpm version.
- Stable releases are now published only from a `vX.Y.Z` tag on `main` that matches `package.json` and this changelog; canary releases still publish on every push to `main`. Workflows pin actions, avoid credential persistence, and narrow the secrets passed to the leak gate.
- Set the pnpm release-age policy in `pnpm-workspace.yaml`, moved to pnpm 11.28.8, and added low-memory development defaults.
- Upgraded the development lint configuration to `@vllnt/eslint-config` 2.0.0 and refreshed development and integration-test dependencies, with scoped overrides for patched releases of two transitive development dependencies (`handlebars`, `deepmerge-ts`).

### Fixed

- `nodejs.json` and `react.json` no longer enable `incremental`. With it, a clean build that deleted only the output directory could reuse a leftover `.tsbuildinfo` and emit nothing, so a package could be published empty. JavaScript, declaration, and source-map output of a clean build is unchanged; only build caching changes, so this ships as a patch under the README's build-cache exception. Ordinary `tsc` and `tsc --project` builds using these presets are no longer incremental and no longer write a `.tsbuildinfo`; `tsc --build` and `composite` projects still write one. To restore caching for ordinary builds, set `incremental: true` in your project; setting only `tsBuildInfoFile` is not enough. `nextjs.json` keeps `incremental` because it does not emit.

## [2.0.0] - 2026-08-31

### Added

- Added compiler-backed fixtures for every preset under TypeScript 6 and TypeScript 7.
- Added installed-tarball, declaration-emit, React/Vite, and Next.js integration checks.
- Added pnpm, formatting, linting, Vitest, and 100% test-helper coverage gates.
- Added explicit JSON package exports and public package documentation.

### Changed

- Prepared the package as version `2.0.0` so merges publish `2.0.0-canary.<sha>` to the npm `canary` tag.
- Upgraded the primary compiler to TypeScript 7.0.2 while retaining the TypeScript 6 compatibility API for dependent tooling.
- Made ambient types explicit with `types: []`, enabled `noUncheckedSideEffectImports` and stable type ordering, and disabled library replacement.
- Updated CI and trusted publishing workflows for deterministic pnpm installs, current actions, pinned OIDC-capable npm, provenance, and generated GitHub release notes.

### Breaking

- Dropped TypeScript 5; supported compilers are now TypeScript `>=6.0.2 <8`.
- Ambient `@types` packages must be listed explicitly by consumers.
- Emitting projects must set `rootDir` explicitly to retain their intended output layout.

## [1.0.0] - 2026-03-05

### Added

- Initial public release of shared TypeScript configuration presets for VLLNT projects.
- Added `base.json`, `nodejs.json`, `node-library.json`, `react.json`, and `nextjs.json` presets.
- Documented Node.js 22+ and TypeScript 5+ expectations.

[3.0.1]: https://github.com/vllnt/typescript/compare/v3.0.0...v3.0.1
[3.0.0]: https://github.com/vllnt/typescript/compare/v2.0.1...v3.0.0
[2.0.1]: https://github.com/vllnt/typescript/compare/v2.0.0...v2.0.1
[2.0.0]: https://github.com/vllnt/typescript/compare/v1.0.0...v2.0.0
[1.0.0]: https://github.com/vllnt/typescript/releases/tag/v1.0.0
