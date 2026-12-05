import createMiddleware from 'next-intl/middleware';
// index.ts는 navigation(서버 전용 request 설정 포함)까지 불러오므로 proxy에서는 routing만 직접 import
import { routing } from '@/shared/i18n/routing';

// 언어 감지·접두사 처리 (Next.js 16부터 middleware.ts → proxy.ts)
export default createMiddleware(routing);

export const config = {
  // api, _next, _vercel, 확장자가 있는 파일(favicon.ico, sitemap.xml 등)은 제외
  // 문자열 안이라 \. 이 아니라 \\. 로 써야 정규식의 '.'(점 문자)가 된다
  matcher: '/((?!api|_next|_vercel|.*\\..*).*)',
};
