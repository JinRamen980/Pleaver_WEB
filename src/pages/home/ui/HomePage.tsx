import type { Metadata } from 'next';
import Image from 'next/image';
import { Fragment } from 'react';
import { useTranslations } from 'next-intl';
import { getTranslations } from 'next-intl/server';
import { Link } from '@/shared/i18n';
import { cn } from '@/shared/lib';
import { RoundImage } from '@/shared/ui/RoundImage';
import { AdoptCard } from './AdoptCard';
import {
  MOCK_ADOPT_ANIMALS,
  MOCK_MY_SHELTERS,
  MOCK_SPONSOR_SUMMARY,
  MOCK_TODAY_NEWS,
} from '../model/mock';

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations('common');

  return { title: { absolute: t('appName') } };
}

type SectionHeaderProps = {
  title: string;
  moreLabel?: string;
  moreHref?: string;
};

function SectionHeader({ title, moreLabel, moreHref }: SectionHeaderProps) {
  return (
    <div className="flex h-7.5 items-center justify-between">
      <h2 className="typo-h3 text-strong">{title}</h2>
      {moreLabel && moreHref && (
        <Link href={moreHref} className="flex items-center gap-0.5 typo-label-m text-sub">
          {moreLabel}
          <Image src="/icons/chevron-right-16.svg" alt="" width={16} height={16} />
        </Link>
      )}
    </div>
  );
}

export function HomePage() {
  const t = useTranslations('home');
  const summary = MOCK_SPONSOR_SUMMARY;
  const stats = [
    t('stats.shelters', { count: summary.shelterCount }),
    t('stats.amount', { amount: summary.totalAmount }),
    t('stats.cheers', { count: summary.cheerCount }),
  ];

  return (
    <div className="mx-auto flex w-full max-w-300 flex-col pt-7 pb-20">
      <section className="relative h-80 overflow-hidden rounded-[32px]">
        <Image
          src="/images/dog-grass.jpg"
          alt=""
          fill
          priority
          sizes="1200px"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-[rgb(43_32_29/0.32)]" />
        <div className="absolute top-13 left-14 flex flex-col gap-1 text-white">
          <p className="typo-body-l text-white/90">
            {t('greeting', { nickname: summary.nickname })}
          </p>
          <p className="flex items-end gap-1.5">
            <span className="text-[96px] leading-[1.1] font-extrabold tracking-[-0.04em]">
              {summary.days}
            </span>
            <span className="typo-h2">{t('daysSuffix')}</span>
          </p>
        </div>
        <ul className="absolute top-61 left-14 flex items-center gap-3.5 typo-label-l text-white/95">
          {stats.map((stat, index) => (
            <Fragment key={stat}>
              {index > 0 && <Image src="/icons/dot-white-4.svg" alt="" width={4} height={4} />}
              <li>{stat}</li>
            </Fragment>
          ))}
        </ul>
        <Link
          href="/chat"
          className="absolute top-60 right-14 flex items-center gap-2.5 rounded-full bg-white/92 py-2 pr-4.5 pl-2 typo-label-m text-strong transition-colors hover:bg-white"
        >
          <span className="flex">
            {MOCK_MY_SHELTERS.map((shelter, index) => (
              <RoundImage
                key={shelter.id}
                src={shelter.imageUrl}
                size={32}
                className={cn('border-2 border-white', index > 0 && '-ml-2.5')}
              />
            ))}
          </span>
          {t('newsBadge', { count: summary.newsCount })}
          <Image src="/icons/arrow-right-16.svg" alt="" width={16} height={16} />
        </Link>
      </section>

      <div className="mt-10 flex justify-between">
        <section className="flex w-130 flex-col gap-4">
          <SectionHeader title={t('myShelters')} />
          <ul className="flex gap-6">
            {MOCK_MY_SHELTERS.map((shelter) => (
              <li key={shelter.id}>
                <Link href="/chat" className="flex flex-col items-center gap-2.5">
                  <RoundImage
                    src={shelter.imageUrl}
                    size={72}
                    className={cn(shelter.hasNews && 'border-3 border-primary')}
                  />
                  <span className="typo-label-m text-body">{shelter.name}</span>
                </Link>
              </li>
            ))}
            <li>
              <Link href="/payment" className="flex flex-col items-center gap-2.5">
                <span className="flex size-18 items-center justify-center rounded-full bg-muted">
                  <Image src="/icons/plus-24.svg" alt="" width={24} height={24} />
                </span>
                <span className="typo-label-m text-sub">{t('findMore')}</span>
              </Link>
            </li>
          </ul>
        </section>

        <section className="flex w-150 flex-col gap-4">
          <SectionHeader title={t('todayNews')} moreLabel={t('all')} moreHref="/chat" />
          <ul className="flex flex-col gap-4.5">
            {MOCK_TODAY_NEWS.map((news) => (
              <li key={news.id}>
                <Link href="/chat" className="flex items-center gap-3.5">
                  <RoundImage src={news.imageUrl} size={48} />
                  <span className="flex flex-1 flex-col gap-[3px]">
                    <span className="flex items-center gap-2">
                      <span className="typo-label-l text-strong">{news.shelterName}</span>
                      <span className="typo-caption text-disabled">{news.timeLabel}</span>
                    </span>
                    <span className="typo-body-m text-body">{news.content}</span>
                  </span>
                  <Image src="/icons/dot-primary-8.svg" alt="" width={8} height={8} />
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <section className="mt-13 flex flex-col gap-4.5">
        <SectionHeader title={t('needFamily')} moreLabel={t('allAdoptions')} moreHref="/adoption" />
        <div className="flex gap-5">
          {MOCK_ADOPT_ANIMALS.map((animal) => (
            <AdoptCard key={animal.id} animal={animal} />
          ))}
        </div>
      </section>
    </div>
  );
}
