// FluentForge ESLint flat config.
// NOTE(security): the XSS hygiene rules below are part of `npm run security:check` and must stay "error".
import js from '@eslint/js';
import tseslint from 'typescript-eslint';
import reactHooks from 'eslint-plugin-react-hooks';
import globals from 'globals';

const xssMessage = 'XSS hygiene: raw HTML sinks are banned in FluentForge. Render text through React instead.';

export default tseslint.config(
  {
    ignores: [
      '**/node_modules/**',
      '**/dist/**',
      '**/.data/**',
      '**/.data-*/**',
      'playwright-report/**',
      'test-results/**',
      '.tools/**',
      '.agents/**',
    ],
  },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  {
    files: ['**/*.{ts,tsx,js,mjs,cjs}'],
    languageOptions: {
      ecmaVersion: 2023,
      sourceType: 'module',
      globals: { ...globals.node, ...globals.browser },
    },
    rules: {
      '@typescript-eslint/no-unused-vars': ['error', { argsIgnorePattern: '^_', varsIgnorePattern: '^_' }],
      // ---- XSS / unsafe UI primitives (security gate) ----
      'no-alert': 'error',
      'no-restricted-globals': [
        'error',
        { name: 'alert', message: 'Use an in-app dialog instead of alert().' },
        { name: 'confirm', message: 'Use an in-app dialog instead of confirm().' },
        { name: 'prompt', message: 'Use an in-app form instead of prompt().' },
        { name: 'localStorage', message: 'Secrets and progress live server-side; localStorage is banned.' },
        { name: 'sessionStorage', message: 'Secrets and progress live server-side; sessionStorage is banned.' },
      ],
      'no-restricted-properties': [
        'error',
        { property: 'innerHTML', message: xssMessage },
        { property: 'outerHTML', message: xssMessage },
        { property: 'insertAdjacentHTML', message: xssMessage },
        { object: 'document', property: 'write', message: xssMessage },
        { object: 'document', property: 'writeln', message: xssMessage },
        { object: 'window', property: 'localStorage', message: 'localStorage is banned.' },
        { object: 'window', property: 'sessionStorage', message: 'sessionStorage is banned.' },
        { object: 'window', property: 'alert', message: 'alert() is banned.' },
        { object: 'window', property: 'confirm', message: 'confirm() is banned.' },
        { object: 'window', property: 'prompt', message: 'prompt() is banned.' },
      ],
      'no-restricted-syntax': [
        'error',
        { selector: "JSXAttribute[name.name='dangerouslySetInnerHTML']", message: xssMessage },
        { selector: "Property[key.name='dangerouslySetInnerHTML']", message: xssMessage },
        { selector: "Property[key.name='__html']", message: xssMessage },
      ],
    },
  },
  {
    files: ['apps/web/**/*.{ts,tsx}'],
    plugins: { 'react-hooks': reactHooks },
    rules: {
      'react-hooks/rules-of-hooks': 'error',
      'react-hooks/exhaustive-deps': 'warn',
    },
  },
  {
    files: ['apps/web/public/**/*.js'],
    languageOptions: {
      sourceType: 'script',
      globals: {
        ...globals.audioWorklet,
      },
    },
  },
  {
    files: ['**/*.test.ts', '**/test/**/*.ts', 'e2e/**/*.ts'],
    rules: {
      '@typescript-eslint/no-non-null-assertion': 'off',
    },
  },
);
