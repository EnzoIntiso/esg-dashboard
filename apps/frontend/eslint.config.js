import js from "@eslint/js";
import tseslint from "typescript-eslint";
import vue from "eslint-plugin-vue";
import globals from "globals";
import vueParser from "vue-eslint-parser";

export default [
  // Ignore build artifacts, dependencies, and auto-generated files
  {
    ignores: ["dist/**", "node_modules/**", "coverage/**", "env.d.ts"],
  },

  // Base configurations for JavaScript and TypeScript
  js.configs.recommended,
  ...tseslint.configs.recommended,

  // Vue 3 essential rules
  ...vue.configs["flat/strongly-recommended"],

  // Configuration for Vue files (uses tseslint parser inside <script> blocks)
  {
    files: ["**/*.vue"],
    languageOptions: {
      parser: vueParser,
      parserOptions: {
        parser: tseslint.parser,
        ecmaVersion: "latest",
        sourceType: "module",
      },
      globals: {
        ...globals.browser,
      },
    },
  },

  // Custom stylistic and quality rules
  {
    rules: {
      "curly": ["error", "all"],
      "brace-style": ["error", "1tbs", { "allowSingleLine": false }],      
      "padding-line-between-statements": [
        "error",
        // Force a blank line after every block-like statement (if, for, while, etc.)
        { "blankLine": "always", "prev": "block-like", "next": "*" },        
        // Ensure a blank line before 'if' statements to separate them from preceding code
        { "blankLine": "always", "prev": "*", "next": "if" },        
        // Exception: Allow 'if' statements to follow an opening brace (e.g., at the start of a function) 
        // without an extra blank line
        { "blankLine": "any", "prev": ["block-like"], "next": "if" },
        // Force separation between consecutive multiline blocks (crucial for braced 'if' statements)
        { "blankLine": "always", "prev": "multiline-block-like", "next": "multiline-block-like" }
      ],
      // Disable standard indent rule to prevent conflicts with Vue-specific indentation
      "indent": "off" 
    }
  },

  // Specific configuration for Vue files indentation
  {
    files: ["**/*.vue"],
    rules: {
      "vue/script-indent": ["error", 2, {
        "baseIndent": 0, // Set to 0 to keep top-level <script> content aligned with the tag
        "switchCase": 1,
        "ignores": []
      }]
    }
  }
];