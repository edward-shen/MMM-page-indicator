import css from '@eslint/css'
import { defineConfig } from 'eslint/config'
import globals from 'globals'
import { flatConfigs as importX } from 'eslint-plugin-import-x'
import js from '@eslint/js'
import json from '@eslint/json'
import markdown from '@eslint/markdown'
import stylistic from '@stylistic/eslint-plugin'

export default defineConfig([
  { files: ['**/*.css'], plugins: { css }, language: 'css/css', extends: ['css/recommended'], rules: {
    'css/no-important': 'off',
  }},
  {
    files: ['**/*.js', '**/*.mjs'],
    languageOptions: {
      ecmaVersion: 'latest',
      globals: {
        ...globals.browser,
        ...globals.node,
        Log: 'readonly',
        MM: 'readonly',
        Module: 'readonly',
      },
      sourceType: 'module',
    },
    extends: [importX.recommended, js.configs.recommended, stylistic.configs.recommended],
  },
  { files: ['**/*.json'], ignores: ['package-lock.json'], plugins: { json }, extends: ['json/recommended'], language: 'json/json' },
  { files: ['**/*.md'], plugins: { markdown }, extends: ['markdown/recommended'], language: 'markdown/gfm' },
])
