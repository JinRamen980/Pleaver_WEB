import type { Metadata } from 'next';
import { Gothic_A1, Nunito } from 'next/font/google';
import type { ReactNode } from 'react';
import { getLocale, getTranslations } from 'next-intl/server';
import { SITE_URL } from '@/shared/config';
import { routing } from '@/shared/i18n';
import { FeedbackFab, TestGuideDialog } from '@/widgets/test-guide';
import { AppProvider } from '../providers';
import '../styles/globals.css';

// Gothic A1은 한글 글리프가 subsets 목록에 없어 preload를 끄고 unicode-range 조각으로 받는다
const gothicA1 = Gothic_A1({
  weight: ['400', '500', '600', '700', '800'],
  subsets: ['latin'],
  preload: false,
  display: 'swap',
  variable: '--font-gothic-a1',
});

// 로고 워드마크 전용
const nunito = Nunito({
  weight: '800',
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-nunito',
});

type RootLayoutProps = {
  children: ReactNode;
};

export async function RootLayout({ children }: RootLayoutProps) {
  const locale = await getLocale();

  return (
    <html lang={locale} className={`${gothicA1.variable} ${nunito.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <AppProvider>
          {children}
          {/* 테스트 기간 안내: 처음 들어오면 모달, 이후엔 오른쪽 아래 버튼으로 다시 보기 */}
          <TestGuideDialog />
          <FeedbackFab />
        </AppProvider>
      </body>
    </html>
  );
}

// Cache Components에서는 루트 파라미터([locale])마다 최소 1개 값이 필요하다
export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations('common');

  return {
    metadataBase: new URL(SITE_URL),
    title: { default: t('appName'), template: `%s | ${t('appName')}` },
    description: t('description'),
    openGraph: { siteName: t('appName'), type: 'website' },
  };
}
