import { defineRouting } from 'next-intl/routing';

export const routing = defineRouting({
  locales: ['ko', 'en'],
  defaultLocale: 'ko',
  // 기본 언어(ko)는 접두사 없이(/shelters), 나머지는 /en/shelters
  localePrefix: 'as-needed',
});

export type Locale = (typeof routing.locales)[number];
