import ignores from "@vllnt/eslint-config/ignores";
import nodejs from "@vllnt/eslint-config/nodejs";

export default [
  ...ignores,
  {
    ignores: [
      // Compiler inputs that break a flag on purpose (a switch fallthrough, for
      // example); no tsconfig covers them. The other fixtures are linted.
      "tests/fixtures/flags/**",
      "tests/integration/nextjs/next-env.d.ts",
      "tests/integration/**/.next/**",
      "tests/integration/**/dist/**",
    ],
  },
  ...nodejs,
];
