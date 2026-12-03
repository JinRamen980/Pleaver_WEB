import { notFound } from 'next/navigation';
import * as rootParams from 'next/root-params';
import { hasLocale } from 'next-intl';
import { getRequestConfig } from 'next-intl/server';
import { routing } from './routing';

// next-intl 플러그인이 읽는 요청 설정 (next.config.ts에서 경로 지정)
// Cache Components와 함께 정적 렌더링되도록 locale은 next/root-params로 읽는다
export default getRequestConfig(async ({ locale }) => {
  if (!locale) {
    const paramValue = await rootParams.locale();
    if (!hasLocale(routing.locales, paramValue)) notFound();
    locale = paramValue;
  }

  return {
    locale,
    messages: (await import(`./locales/${locale}.json`)).default,
  };
});
