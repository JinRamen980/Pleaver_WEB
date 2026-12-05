import Image from 'next/image';
import { Suspense } from 'react';
import { useTranslations } from 'next-intl';
import { Link } from '@/shared/i18n';
import { Logo } from '@/shared/ui/Logo';
import { RoundImage } from '@/shared/ui/RoundImage';
import { HeaderNav } from './HeaderNav';
import { NavLinks } from './NavLinks';

export function Header() {
  const t = useTranslations('header');

  return (
    <header className="sticky top-0 z-40 h-18 bg-background/85 backdrop-blur-[10px]">
      <div className="mx-auto flex h-full max-w-300 items-center justify-between">
        <div className="flex items-center gap-9">
          <Link href="/" aria-label={t('home')}>
            <Logo />
          </Link>
          {/* 동적 경로(게시글 상세)에서는 현재 경로를 요청 시점에야 알 수 있다 */}
          <Suspense fallback={<NavLinks pathname={null} />}>
            <HeaderNav />
          </Suspense>
        </div>
        <div className="flex items-center gap-3">
          {/* 검색은 아직 형식만 있다 */}
          <label className="flex h-10 w-65 items-center gap-2 rounded-full bg-muted px-4">
            <Image src="/icons/search-18.svg" alt="" width={18} height={18} />
            <span className="sr-only">{t('search')}</span>
            <input
              type="search"
              placeholder={t('searchPlaceholder')}
              className="min-w-0 flex-1 bg-transparent typo-body-s text-strong outline-none placeholder:text-disabled"
            />
          </label>
          <Link href="/chat" aria-label={t('chat')}>
            <Image src="/icons/header-chat.svg" alt="" width={28} height={40} />
          </Link>
          <button type="button" aria-label={t('notifications')}>
            <Image src="/icons/header-bell.svg" alt="" width={28} height={40} />
          </button>
          <button
            type="button"
            aria-label={t('profile')}
            className="rounded-full border-2 border-primary"
          >
            <RoundImage src="/images/kongi.jpg" size={36} />
          </button>
        </div>
      </div>
    </header>
  );
}
