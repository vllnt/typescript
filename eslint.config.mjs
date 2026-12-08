import ignores from "@vllnt/eslint-config/ignores";
import nodejs from "@vllnt/eslint-config/nodejs";

export default [
  ...ignores,
  {
    ignores: [
      // Compiler inputs, not code: the tests type-check them with every preset,
      // and the flags and invalid fixtures must fail on purpose.
      "tests/fixtures/**",
      "tests/integration/nextjs/next-env.d.ts",
      "tests/integration/**/.next/**",
      "tests/integration/**/dist/**",
    ],
  },
  ...nodejs,
];
