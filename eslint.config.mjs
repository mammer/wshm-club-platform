import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

export default defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    // These React Compiler rules arrived with eslint-config-next 16 and flag
    // patterns that are all over the existing admin pages (setState inside
    // useEffect, small components declared inside other components). They are
    // real clean-up work, tracked separately, so for now they warn instead of
    // failing CI. Every other rule is an error.
    rules: {
      "react-hooks/set-state-in-effect": "warn",
      "react-hooks/static-components": "warn",
      "react-hooks/refs": "warn",
    },
  },
  globalIgnores([
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    "src/generated/**",
    "app/generated/**",
  ]),
]);
