'use client';

import Image from 'next/image';
import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { Link } from '@/shared/i18n';
import { cn } from '@/shared/lib';
import { buttonVariants } from '@/shared/ui/button';
import { CHARGED_AMOUNT, DELIVERY_RATE, MEMBERSHIP_PLANS, POPULAR_PLAN } from '../model/mock';

const BENEFITS = ['chat', 'community', 'live'] as const;

type MembershipFormProps = {
  shelterName: string;
};

export function MembershipForm({ shelterName }: MembershipFormProps) {
  const t = useTranslations('payment');
  const [plan, setPlan] = useState<number>(POPULAR_PLAN);
  const delivered = Math.round(plan * DELIVERY_RATE);

  return (
    <section className="mt-17 flex w-130 flex-col gap-9">
      <div className="flex flex-col gap-3">
        <h1 className="typo-display whitespace-pre-line text-strong">
          {t('title', { shelter: shelterName })}
        </h1>
        <p className="typo-body-l text-sub">{t('description')}</p>
      </div>

      <fieldset className="flex flex-col gap-1">
        <legend className="sr-only">{t('planLabel')}</legend>
        {MEMBERSHIP_PLANS.map((amount) => {
          const isSelected = amount === plan;

          return (
            <label
              key={amount}
              className={cn(
                'flex cursor-pointer items-center gap-3.5 rounded-[18px] px-5 py-4.5 transition-colors',
                isSelected ? 'bg-surface shadow-raised' : 'hover:bg-surface/60',
              )}
            >
              <input
                type="radio"
                name="plan"
                value={amount}
                checked={isSelected}
                onChange={() => setPlan(amount)}
                className="sr-only"
              />
              <Image
                src={isSelected ? '/icons/radio-on.svg' : '/icons/radio-off.svg'}
                alt=""
                width={22}
                height={22}
              />
              <span className={cn('typo-h3', isSelected ? 'text-strong' : 'text-body')}>
                {t('monthly', { amount })}
              </span>
              {amount === POPULAR_PLAN && (
                <span className="typo-label-s text-primary">{t('popular')}</span>
              )}
            </label>
          );
        })}
      </fieldset>

      <div className="flex flex-col gap-2.5">
        <p className="flex items-center gap-1.5 typo-body-m text-body">
          {t.rich('delivered', {
            amount: delivered,
            strong: (chunks) => <strong className="typo-label-l text-primary">{chunks}</strong>,
          })}
          <span className="flex items-center gap-0.5 pl-1.5 typo-label-s text-sub">
            {t('detail')}
            <Image src="/icons/chevron-right-14.svg" alt="" width={14} height={14} />
          </span>
        </p>
        <ul className="flex items-center gap-4">
          {BENEFITS.map((benefit) => (
            <li key={benefit} className="flex items-center gap-1 typo-body-s text-body">
              <Image src="/icons/check-16.svg" alt="" width={16} height={16} />
              {t(`benefits.${benefit}`)}
            </li>
          ))}
        </ul>
      </div>

      {/* 결제 연동 전이라 실제 결제 없이(0원) 바로 커뮤니티로 넘어간다 */}
      <div className="flex flex-col gap-3">
        <Link
          href="/community"
          className={cn(buttonVariants({ variant: 'cta', size: 'pill-lg' }), 'h-14 w-full')}
        >
          {t('join', { amount: plan })}
        </Link>
        <p className="typo-caption text-primary">{t('trial', { amount: CHARGED_AMOUNT })}</p>
        <p className="typo-caption text-sub">{t('cancelNotice')}</p>
      </div>
    </section>
  );
}
