import reactPlugin from '@eslint-react/eslint-plugin'
import js from '@eslint/js'
import prettier from 'eslint-config-prettier'
import astro from 'eslint-plugin-astro'
import { defineConfig } from 'eslint/config'
import tseslint from 'typescript-eslint'

export default defineConfig([
  {
    ignores: [
      '.astro/**',
      'node_modules/**',
      'dist/**',
      '.prettierrc.js',
      'src/libs/api/generated*.ts',
    ],
  },

  js.configs.recommended,

  ...astro.configs.recommended,

  {
    files: ['**/*.{jsx,tsx}'],
    extends: [reactPlugin.configs.recommended],
  },

  {
    files: ['**/*.{ts,tsx}'],
    extends: [tseslint.configs.recommended, reactPlugin.configs['recommended-typescript']],
    rules: {
      '@typescript-eslint/consistent-type-imports': 'error',
      '@typescript-eslint/no-import-type-side-effects': 'error',
      '@typescript-eslint/no-unused-vars': [
        'error',
        {
          argsIgnorePattern: '^_',
          varsIgnorePattern: '^_',
          caughtErrorsIgnorePattern: '^_',
          destructuredArrayIgnorePattern: '^_',
        },
      ],
      '@typescript-eslint/no-unused-expressions': [
        'error',
        { allowShortCircuit: true, allowTernary: true },
      ],
    },
  },

  {
    files: ['**/*.astro/*.{js,ts}'],
    rules: {
      'prefer-rest-params': 'off',
    },
  },

  prettier,
])
