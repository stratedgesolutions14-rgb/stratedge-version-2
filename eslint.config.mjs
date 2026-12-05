import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Block console.log, allow console.warn and console.error
  {
  rules: {
     "no-console": ["error", { allow: ["warn", "error"] }],
   },
  },
  // Places where console.log is allowed
  {
    files: ["scripts/**", "**/*.test.{js,jsx,ts,tsx}", "**/__tests__/**"],
    rules: { "no-console": "off" },
  },

  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    // Reference copy of the old site: never lint it.
    "stratedgesolutions/**",
  ]),
]);

export default eslintConfig;
