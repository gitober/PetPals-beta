import globals from "globals";
import pluginJs from "@eslint/js";

/** @type {import('eslint').Linter.Config[]} */
export default [
  { files: ["**/*.{js,mjs,cjs}"] },
  { ignores: ["node_modules/**", "uploads/**"] },
  { languageOptions: { globals: { ...globals.node, ...globals.jest } } },
  pluginJs.configs.recommended,
  // Arguments named _something are deliberately unused (e.g. Express's 4-argument error handler)
  { rules: { "no-unused-vars": ["error", { argsIgnorePattern: "^_" }] } },
];
