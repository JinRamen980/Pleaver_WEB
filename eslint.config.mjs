import pluginQuery from '@tanstack/eslint-plugin-query';
import { defineConfig, globalIgnores } from 'eslint/config';
import nextVitals from 'eslint-config-next/core-web-vitals';
import nextTs from 'eslint-config-next/typescript';

export default defineConfig([
  ...nextVitals,
  ...nextTs,
  ...pluginQuery.configs['flat/recommended'],
  globalIgnores(['.next/**', 'out/**', 'build/**', 'next-env.d.ts']),
  {
    files: ['**/*.{ts,tsx}'],
    rules: {
      '@typescript-eslint/no-explicit-any': 'error',
      '@typescript-eslint/consistent-type-definitions': ['error', 'type'],
    },
  },
  {
    rules: {
      'no-console': ['error', { allow: ['warn', 'error'] }],
      'import/order': [
        'error',
        {
          groups: ['builtin', 'external', 'internal', ['parent', 'sibling', 'index']],
          pathGroups: [
            { pattern: '{react,react-dom,next,next/**}', group: 'builtin', position: 'before' },
            { pattern: '@/**', group: 'internal' },
          ],
          pathGroupsExcludedImportTypes: ['react', 'react-dom'],
          'newlines-between': 'never',
          alphabetize: { order: 'asc', caseInsensitive: true },
        },
      ],
      // FSD: 슬라이스 밖에서는 Public API(index.ts)로만 import
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            {
              group: ['@/*/*/*', '!@/shared/*/*'],
              message: '슬라이스는 Public API(index.ts)로만 import 해주세요. 예: @/entities/animal',
            },
          ],
          paths: [
            {
              name: 'next/link',
              message: "언어 접두사가 유지되도록 '@/shared/i18n'의 Link를 사용해주세요.",
            },
          ],
        },
      ],
    },
  },
  {
    // CLI 스크립트(하네스·도구)는 결과를 표준 출력으로 내보낸다
    files: ['.claude/**/*.mjs', 'scripts/**/*.mjs'],
    rules: { 'no-console': 'off' },
  },
  {
    // next-intl 타입 확장은 interface 선언 병합이 필요하다
    files: ['src/shared/i18n/global.d.ts'],
    rules: { '@typescript-eslint/consistent-type-definitions': 'off' },
  },
]);
