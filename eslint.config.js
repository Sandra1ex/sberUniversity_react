import js from "@eslint/js"
import globals from "globals"
import tseslint from "typescript-eslint"
import react from "eslint-plugin-react"
import reactHooks from "eslint-plugin-react-hooks"
import reactRefresh from "eslint-plugin-react-refresh"
import jsxA11y from "eslint-plugin-jsx-a11y"
import importPlugin from "eslint-plugin-import"
import boundaries from "eslint-plugin-boundaries"
import prettier from "eslint-config-prettier"
import { globalIgnores } from "eslint/config"

const layer = (from, to) => ({
  from: { element: { type: from } },
  allow: { to: { element: { types: to } } },
})

export default tseslint.config([
  globalIgnores(["dist"]),
  {
    files: ["**/*.{ts,tsx}"],
    extends: [
      js.configs.recommended,
      tseslint.configs.recommended,
      react.configs.flat.recommended,
      react.configs.flat["jsx-runtime"],
      reactHooks.configs["recommended-latest"],
      reactRefresh.configs.vite,
      jsxA11y.flatConfigs.recommended,
      importPlugin.flatConfigs.recommended,
      importPlugin.flatConfigs.typescript,
    ],
    languageOptions: {
      ecmaVersion: 2020,
      globals: globals.browser,
    },
    plugins: { boundaries },
    settings: {
      react: { version: "detect" },
      "import/resolver": {
        typescript: { project: "./tsconfig.app.json" },
      },
      "boundaries/elements": [
        { type: "shared", pattern: "src/shared/*" },
        { type: "entities", pattern: "src/entities/*" },
        { type: "features", pattern: "src/features/*" },
        { type: "widgets", pattern: "src/widgets/*" },
        { type: "pages", pattern: "src/pages/*" },
        { type: "app", pattern: "src/app/*" },
      ],
    },
    rules: {
      "import/no-unresolved": "off",
      "import/order": [
        "error",
        {
          groups: [
            "builtin",
            "external",
            ["internal", "parent", "sibling", "index", "unknown"],
            "object",
            "type",
          ],
          pathGroups: [
            { pattern: "{react,react-dom}{,/**}", group: "external", position: "before" },
            {
              pattern: "{./,../,../../,}**/use[A-Z]*",
              group: "index",
              position: "after",
            },
            { pattern: "{./,../,../../,}**/consts", group: "type", position: "after" },
            { pattern: "{./,../,../../,}**/*.css", group: "type", position: "after" },
          ],
          pathGroupsExcludedImportTypes: ["type"],
          warnOnUnassignedImports: true,
        },
      ],

      "boundaries/dependencies": [
        "error",
        {
          default: "disallow",
          policies: [
            layer("shared", ["shared"]),
            layer("entities", ["shared"]),
            layer("features", ["shared", "entities"]),
            layer("widgets", ["shared", "entities", "features"]),
            layer("pages", ["shared", "entities", "features", "widgets"]),
            layer("app", ["shared", "entities", "features", "widgets", "pages"]),
          ],
        },
      ],
    },
  },
  prettier,
])
