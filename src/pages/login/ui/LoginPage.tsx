import type { Metadata } from 'next';
import Image from 'next/image';
import { getTranslations } from 'next-intl/server';
import { Link } from '@/shared/i18n';
import { Logo } from '@/shared/ui/Logo';

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations('login');

  return { title: t('metaTitle'), robots: { index: false } };
}

export async function LoginPage() {
  const t = await getTranslations('login');

  return (
    <main className="flex min-h-dvh flex-1 gap-6 p-6">
      <section className="relative hidden w-[46%] max-w-220 shrink-0 overflow-hidden rounded-[40px] lg:block">
        <Image
          src="/images/login-hero.jpg"
          alt={t('heroAlt')}
          fill
          priority
          sizes="(min-width: 1024px) 46vw, 0px"
          className="object-cover"
        />
        <div className="absolute inset-x-0 bottom-0 h-100 bg-[rgb(43_32_29/0.32)]" />
        <p className="absolute bottom-[86px] left-16 typo-h1 whitespace-pre-line text-white">
          {t('heroCopy')}
        </p>
      </section>

      <section className="flex flex-1 items-center justify-center">
        <div className="flex w-full max-w-100 flex-col gap-3">
          <Logo />
          <h1 className="mt-7 typo-h1 text-strong">{t('title')}</h1>
          <p className="typo-body-m text-sub">{t('description')}</p>
          {/* 지금은 형식만 있는 로그인이라 바로 커뮤니티로 넘어간다. 실제 OAuth는 web-auth 참고 */}
          <Link
            href="/community"
            className="mt-6 flex h-13 items-center justify-center gap-2.5 rounded-full bg-white typo-label-l text-strong transition-colors hover:bg-white/70"
          >
            <Image src="/icons/google.svg" alt="" width={20} height={20} />
            {t('google')}
          </Link>
        </div>
      </section>
    </main>
  );
}
