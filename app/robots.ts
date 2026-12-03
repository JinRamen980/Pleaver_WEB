import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/shared/config';

export default function robots(): MetadataRoute.Robots {
  return {
    // 로그인 후 화면은 검색 노출 대상이 아니다
    rules: { userAgent: '*', allow: '/', disallow: ['/chat', '/live', '/community', '/my'] },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
