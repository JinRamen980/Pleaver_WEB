import type { Metadata } from 'next';
import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { getTranslations } from 'next-intl/server';
import { Link } from '@/shared/i18n';
import { cn } from '@/shared/lib';
import { buttonVariants } from '@/shared/ui/button';

const STEPS = ['choose', 'sponsor', 'updates'] as const;

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations('common');

  return { title: { absolute: t('appName') } };
}

export function HomePage() {
  const t = useTranslations('home');

  return (
    <div className="mx-auto flex w-full max-w-300 flex-col gap-16 pt-10 pb-20">
      <section className="relative h-120 overflow-hidden rounded-[40px]">
        <Image
          src="/images/login-hero.jpg"
          alt={t('heroAlt')}
          fill
          priority
          sizes="1200px"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-[rgb(43_32_29/0.32)]" />
        <div className="absolute bottom-16 left-16 flex flex-col items-start gap-6">
          <h1 className="typo-h1 whitespace-pre-line text-white">{t('heroTitle')}</h1>
          <p className="typo-body-l text-white/90">{t('heroDescription')}</p>
          <Link href="/login" className={buttonVariants({ variant: 'cta', size: 'pill-lg' })}>
            {t('start')}
          </Link>
        </div>
      </section>

      <section aria-labelledby="home-steps-title" className="flex flex-col gap-6">
        <h2 id="home-steps-title" className="typo-h2 text-strong">
          {t('stepsTitle')}
        </h2>
        <ol className="grid grid-cols-3 gap-5">
          {STEPS.map((step, index) => (
            <li key={step} className="flex flex-col gap-3 rounded-3xl bg-surface p-7">
              <span className="flex size-8 items-center justify-center rounded-full bg-tint typo-label-m text-primary">
                {index + 1}
              </span>
              <h3 className="typo-h4 text-strong">{t(`steps.${step}.title`)}</h3>
              <p className="typo-body-s text-sub">{t(`steps.${step}.description`)}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="flex items-center justify-between rounded-3xl bg-tint px-10 py-8">
        <p className="typo-h4 text-strong">{t('communityCopy')}</p>
        <Link
          href="/community"
          className={cn(buttonVariants({ variant: 'tint', size: 'pill' }), 'bg-surface')}
        >
          {t('communityLink')}
        </Link>
      </section>
    </div>
  );
}
