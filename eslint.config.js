import js from '@eslint/js';
import prettier from 'eslint-config-prettier';
import hooks from 'eslint-plugin-react-hooks';
import globals from 'globals';
import tseslint from 'typescript-eslint';

export default tseslint.config(
  {
    ignores: [
      '**/dist/**',
      '**/storybook-static/**',
      '.impeccable/**',
      'pnpm-lock.yaml',
      'pickit-source/**',
      'atlassian-backup/**',
      'atlassian-result/**',
      'tmp/**',
      '**/.expo/**',
      'apps/api/src/prisma/contract.json',
      'apps/api/src/prisma/contract.d.ts',
      'apps/api/migrations/**',
    ],
  },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  {
    files: ['apps/mobile/*.config.js'],
    rules: { '@typescript-eslint/no-require-imports': 'off' },
  },
  {
    files: ['apps/web/**/*.{ts,tsx}', 'apps/mobile/**/*.{ts,tsx}'],
    plugins: { 'react-hooks': hooks },
    rules: hooks.configs.flat.recommended.rules,
  },
  { languageOptions: { globals: { ...globals.browser, ...globals.node } } },
  prettier,
);
