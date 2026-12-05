import type { Metadata } from 'next';
import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { getTranslations } from 'next-intl/server';
import { Link } from '@/shared/i18n';
import { cn } from '@/shared/lib';
import { buttonVariants } from '@/shared/ui/button';

// 결제 연동 전이라 금액은 0원 고정, 결제 버튼은 바로 커뮤니티로 넘어간다
const SPONSOR_AMOUNT = 0;

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations('payment');

  return { title: t('metaTitle'), robots: { index: false } };
}

export function PaymentPage() {
  const t = useTranslations('payment');
  const amount = t('amount', { amount: SPONSOR_AMOUNT });

  return (
    <div className="mx-auto flex w-full max-w-120 flex-col gap-7 pt-10 pb-20">
      <h1 className="typo-h2 text-strong">{t('title')}</h1>

      <section className="flex items-center gap-4 rounded-3xl bg-surface p-5">
        <Image
          src="/images/sunny-shelter.jpg"
          alt=""
          width={64}
          height={64}
          className="size-16 rounded-2xl object-cover"
        />
        <div className="flex flex-col gap-1">
          <p className="typo-h4 text-strong">{t('shelterName')}</p>
          <p className="typo-body-s text-sub">{t('plan')}</p>
        </div>
      </section>

      <dl className="flex flex-col gap-3 rounded-3xl bg-surface p-6">
        <div className="flex justify-between">
          <dt className="typo-body-m text-sub">{t('monthlyAmount')}</dt>
          <dd className="typo-label-l text-strong">{amount}</dd>
        </div>
        <div className="flex justify-between">
          <dt className="typo-body-m text-sub">{t('method')}</dt>
          <dd className="typo-label-l text-strong">{t('methodValue')}</dd>
        </div>
        <hr className="my-1 border-border" />
        <div className="flex items-center justify-between">
          <dt className="typo-label-l text-strong">{t('total')}</dt>
          <dd className="typo-h2 text-primary">{amount}</dd>
        </div>
      </dl>

      <p className="typo-caption text-sub">{t('notice')}</p>

      <Link
        href="/community"
        className={cn(buttonVariants({ variant: 'cta', size: 'pill-lg' }), 'w-full')}
      >
        {t('pay', { amount })}
      </Link>
    </div>
  );
}
