import { spawnSync } from "node:child_process";
import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join } from "node:path";
import process from "node:process";
import { fileURLToPath } from "node:url";

const require = createRequire(import.meta.url);

/**
 * @typedef {object} Compiler
 * @property {string} binary
 * @property {string} label
 * @property {string} packageName
 * @property {string} versionPrefix
 */

/**
 * The package.json fields the tests read.
 * @typedef {object} PackageJson
 * @property {unknown} [author]
 * @property {Record<string, string>} [bin]
 * @property {unknown} [bugs]
 * @property {string} [description]
 * @property {Record<string, string>} [devDependencies]
 * @property {Record<string, string>} [exports]
 * @property {string[]} [files]
 * @property {unknown} [funding]
 * @property {string} [homepage]
 * @property {string[]} [keywords]
 * @property {string} [name]
 * @property {string} [packageManager]
 * @property {string} [version]
 */

/**
 * The tsconfig fields the tests read.
 * @typedef {object} Tsconfig
 * @property {Record<string, unknown>} [compilerOptions]
 * @property {string} [extends]
 */

/**
 * @typedef {object} RunOptions
 * @property {string} [cwd]
 * @property {number} [timeout]
 */

export const root = join(dirname(fileURLToPath(import.meta.url)), "..");
export const fixtures = join(root, "tests", "fixtures");
export const presets = ["base", "nextjs", "node-library", "nodejs", "react"];
/** @type {[Compiler, Compiler]} TypeScript 6, then TypeScript 7. */
export const compilers = [
  {
    binary: "tsc6",
    label: "TypeScript 6",
    packageName: "typescript",
    versionPrefix: "Version 6.",
  },
  {
    binary: "tsc",
    label: "TypeScript 7",
    packageName: "@typescript/native",
    versionPrefix: "Version 7.",
  },
];

/**
 * `JSON.parse` typed as `unknown`, so each caller states the shape it reads.
 * @param {string} text
 * @returns {unknown}
 */
export function parseJson(text) {
  /** @type {unknown} */
  const value = JSON.parse(text);
  return value;
}

/**
 * @param {string} path
 * @returns {PackageJson}
 */
export function loadPackageJson(path) {
  return /** @type {PackageJson} */ (parseJson(readFileSync(path, "utf8")));
}

/**
 * @param {string} path
 * @returns {Tsconfig}
 */
export function loadTsconfig(path) {
  return /** @type {Tsconfig} */ (parseJson(readFileSync(path, "utf8")));
}

/** @param {Compiler} compiler */
export function compilerPath(compiler) {
  const packagePath = require.resolve(`${compiler.packageName}/package.json`);
  const binary = loadPackageJson(packagePath).bin?.[compiler.binary];
  if (binary === undefined) {
    throw new Error(`${compiler.packageName} has no ${compiler.binary} binary`);
  }
  return join(dirname(packagePath), binary);
}

/**
 * @param {string} command
 * @param {string[]} commandArguments
 * @param {RunOptions} [options]
 */
export function run(command, commandArguments, options = {}) {
  const result = spawnSync(command, commandArguments, {
    cwd: options.cwd ?? root,
    encoding: "utf8",
    timeout: options.timeout ?? 60_000,
  });

  if (result.error) {
    throw result.error;
  }
  if (result.status !== 0) {
    throw new Error(
      `${command} ${commandArguments.join(" ")} failed with status ${String(result.status)}:\n${result.stdout}${result.stderr}`,
    );
  }

  return result.stdout.trim();
}

/**
 * @param {Compiler} compiler
 * @param {string[]} compilerArguments
 * @param {RunOptions} [options]
 */
export function runCompiler(compiler, compilerArguments, options) {
  return run(
    process.execPath,
    [compilerPath(compiler), ...compilerArguments],
    options,
  );
}

/**
 * Packs this package into `directory` and installs the tarball, plus any
 * `devDependencies`, in a new `directory/consumer` project.
 * @param {string} directory
 * @param {Record<string, string>} [devDependencies]
 * @returns {{ consumer: string, files: string[] }}
 */
export function installPackedConsumer(directory, devDependencies = {}) {
  const pack = /** @type {{ filename: string, files: { path: string }[] }} */ (
    parseJson(run("pnpm", ["pack", "--json", "--pack-destination", directory]))
  );
  const consumer = join(directory, "consumer");
  mkdirSync(consumer);
  // Without a workspace file the install ignores the repo's release-age policy.
  copyFileSync(
    join(root, "pnpm-workspace.yaml"),
    join(consumer, "pnpm-workspace.yaml"),
  );
  writeFileSync(
    join(consumer, "package.json"),
    JSON.stringify({
      devDependencies: {
        "@vllnt/typescript": `file:${pack.filename}`,
        ...devDependencies,
      },
      packageManager: loadPackageJson(join(root, "package.json"))
        .packageManager,
      private: true,
    }),
  );
  run(
    "pnpm",
    ["install", "--ignore-scripts", "--config.auto-install-peers=false"],
    { cwd: consumer, timeout: 180_000 },
  );
  return { consumer, files: pack.files.map(({ path }) => path) };
}
