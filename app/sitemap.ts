import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/shared/config';

// TODO: 보호소·입양 공고 API 연동 후 동적 URL(보호소 상세, 동물 상세) 추가
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE_URL,
      alternates: { languages: { ko: SITE_URL, en: `${SITE_URL}/en` } },
    },
  ];
}
