import { defineConfig } from "eslint/config";
import tseslint from "typescript-eslint";
import globals from "globals";

export default defineConfig([
    ...tseslint.configs.recommended,
    {
        files: ["**/*.{ts,js}"],
        languageOptions: {
            ecmaVersion: 2024,
            sourceType: "module",
            globals: {
                ...globals.node,
            },
        },
        rules: {
            "@typescript-eslint/no-explicit-any": "warn",
            "@typescript-eslint/no-unused-vars": ["error", {
                argsIgnorePattern: "^_",
                varsIgnorePattern: "^_",
            }],
            "no-console": ["warn", { allow: ["warn", "error", "info"] }],
            eqeqeq: ["error", "always"],
        },
        ignores: [
            "node_modules/",
            "dist/",
            "build/",
            "coverage/",
            "*.log",
            "*.min.js",
            ".env",
            ".eslintrc.js",
            ".prettierrc",
            "tsconfig.json",
            ".vscode/"
        ]
    },
]);