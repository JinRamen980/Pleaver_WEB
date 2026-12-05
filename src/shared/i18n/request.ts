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
    // 서버·브라우저의 날짜 표시가 같도록 고정 (서비스 지역 기준)
    timeZone: 'Asia/Seoul',
    messages: (await import(`./locales/${locale}.json`)).default,
  };
});
