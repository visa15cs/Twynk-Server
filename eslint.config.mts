import tseslint from "typescript-eslint";
import stylistic from "@stylistic/eslint-plugin";

export default [
  {
    files: ["**/*.ts"],
    ...tseslint.configs.recommended,
    plugins: { stylistic },
    rules: {
      // Enforce blank lines
      "import/newline-after-import": "error",
      "padding-line-between-statements": [
        "error",
        { blankLine: "always", prev: "import", next: "function" },
        { blankLine: "always", prev: "function", next: "function" },
        { blankLine: "always", prev: "function", next: "*" },
        { blankLine: "always", prev: "class", next: "*" }
      ],

      // For indentation/stylistic
      "stylistic/indent": ["error", 2],
      "stylistic/comma-spacing": ["error", { before: false, after: true }],
      "stylistic/space-before-blocks": ["error", "always"],
      "stylistic/keyword-spacing": ["error", { before: true, after: true }],
      "stylistic/block-spacing": ["error", "always"],
      "stylistic/no-multiple-empty-lines": ["error", { max: 1, maxBOF: 0, maxEOF: 0 }]
    }
  }
];
