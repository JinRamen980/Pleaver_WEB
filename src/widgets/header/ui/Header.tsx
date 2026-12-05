import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { Link } from '@/shared/i18n';
import { Logo } from '@/shared/ui/Logo';
import { HeaderNav } from './HeaderNav';

export function Header() {
  const t = useTranslations('header');

  return (
    <header className="sticky top-0 z-40 h-18 bg-background/85 backdrop-blur-[10px]">
      <div className="mx-auto flex h-full max-w-300 items-center justify-between">
        <div className="flex items-center gap-9">
          <Link href="/chat" aria-label={t('home')}>
            <Logo />
          </Link>
          <HeaderNav />
        </div>
        <div className="flex items-center gap-3">
          <Link href="/chat" aria-label={t('chat')}>
            <Image src="/icons/header-chat.svg" alt="" width={28} height={40} />
          </Link>
          <button type="button" aria-label={t('notifications')}>
            <Image src="/icons/header-bell.svg" alt="" width={28} height={40} />
          </button>
          <button
            type="button"
            aria-label={t('profile')}
            className="relative size-10 overflow-hidden rounded-full border-2 border-primary"
          >
            <Image src="/images/kongi.jpg" alt="" fill sizes="40px" className="object-cover" />
          </button>
        </div>
      </div>
    </header>
  );
}
