import type { Metadata } from 'next';
import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { getTranslations } from 'next-intl/server';
import { cn } from '@/shared/lib';
import { CommunityBoard } from './CommunityBoard';
import { MOCK_ADOPTED_THIS_WEEK, MOCK_POPULAR_TAGS } from '../model/mock';

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations('community');

  return { title: t('title'), description: t('metaDescription') };
}

export function CommunityPage() {
  const t = useTranslations('community');

  return (
    <div className="mx-auto flex w-full max-w-300 gap-10 pt-10 pb-20">
      <CommunityBoard />

      <aside className="flex w-70 shrink-0 flex-col gap-3.5">
        <h2 className="typo-h4 text-strong">{t('popularTags')}</h2>
        <ul className="flex flex-wrap gap-2">
          {MOCK_POPULAR_TAGS.map((tag, index) => (
            <li
              key={tag}
              className={cn(
                'rounded-full px-3.5 py-2 typo-label-s',
                index === 0 ? 'bg-tint text-primary' : 'bg-muted text-body',
              )}
            >
              #{tag}
            </li>
          ))}
        </ul>

        <h2 className="mt-5 typo-h4 text-strong">{t('adoptedThisWeek')}</h2>
        <ul className="flex gap-2.5">
          {MOCK_ADOPTED_THIS_WEEK.imageUrls.map((src) => (
            <li key={src} className="relative size-[61px] overflow-hidden rounded-2xl">
              <Image src={src} alt="" fill sizes="61px" className="object-cover" />
            </li>
          ))}
        </ul>
        <p className="typo-body-s text-sub">
          {t('adoptedCount', { count: MOCK_ADOPTED_THIS_WEEK.count })}
        </p>
      </aside>
    </div>
  );
}
