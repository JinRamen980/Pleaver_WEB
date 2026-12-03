import type messages from './locales/ko.json';
import type { routing } from './routing';

// 번역 키 자동완성·오타 검사 (ko.json이 기준)
declare module 'next-intl' {
  interface AppConfig {
    Locale: (typeof routing.locales)[number];
    Messages: typeof messages;
  }
}
