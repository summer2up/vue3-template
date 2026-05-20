import js from "@eslint/js";
import globals from "globals";
import tseslint from "typescript-eslint";
import pluginVue from "eslint-plugin-vue";
import { defineConfig } from "eslint/config";
import globalVar from '.eslintrc-auto-import.json'
import type { ConfigWithExtends } from "@eslint/config-helpers";

export default defineConfig([
  {
    languageOptions: {
      ...globalVar
     }
  },
  { files: ["**/*.{js,mjs,cjs,ts,mts,cts,vue}"], plugins: { js }, extends: ["js/recommended"], languageOptions: { globals: globals.browser } },
  ...(tseslint.configs.recommended as ConfigWithExtends[]),
  // Vue 基础配置
  pluginVue.configs["flat/essential"],
  { files: ["**/*.vue"], languageOptions: { parserOptions: { parser: tseslint.parser } } },
]);
