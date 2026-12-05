import type { NextConfig } from 'next';
import createNextIntlPlugin from 'next-intl/plugin';

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  // 홈 화면은 아직 없어서 첫 진입을 커뮤니티로 보낸다 (proxy보다 먼저 처리됨)
  async redirects() {
    return [
      { source: '/', destination: '/community', permanent: false },
      { source: '/en', destination: '/en/community', permanent: false },
    ];
  },
  turbopack: {
    rules: {
      '*.css': {
        loaders: ['@tailwindcss/turbopack'],
        as: '*.css',
      },
    },
  },
};

const withNextIntl = createNextIntlPlugin('./src/shared/i18n/request.ts');

export default withNextIntl(nextConfig);
