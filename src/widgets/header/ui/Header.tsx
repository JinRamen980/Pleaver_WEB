import Image from 'next/image';
import { Suspense } from 'react';
import { useTranslations } from 'next-intl';
import { Link } from '@/shared/i18n';
import { Logo } from '@/shared/ui/Logo';
import { HeaderNav } from './HeaderNav';
import { NavLinks } from './NavLinks';

export function Header() {
  const t = useTranslations('header');

  return (
    <header className="sticky top-0 z-40 h-18 bg-background/85 backdrop-blur-[10px]">
      <div className="mx-auto flex h-full max-w-300 items-center justify-between">
        <div className="flex items-center gap-9">
          <Link href="/community" aria-label={t('home')}>
            <Logo />
          </Link>
          {/* 동적 경로(게시글 상세)에서는 현재 경로를 요청 시점에야 알 수 있다 */}
          <Suspense fallback={<NavLinks pathname={null} />}>
            <HeaderNav />
          </Suspense>
        </div>
        <div className="flex items-center gap-3">
          <Link href="/chat" aria-label={t('chat')}>
            <Image src="/icons/header-chat.svg" alt="" width={28} height={40} />
          </Link>
        </div>
      </div>
    </header>
  );
}
