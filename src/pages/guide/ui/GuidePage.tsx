import type { Metadata } from 'next';
import { useTranslations } from 'next-intl';
import { getTranslations } from 'next-intl/server';
import { FeedbackMailLink, GuideContent } from '@/widgets/test-guide';

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations('guide');

  return { title: t('metaTitle') };
}

export function GuidePage() {
  const t = useTranslations('guide');

  return (
    <div className="mx-auto flex w-full max-w-170 flex-col gap-8 pt-10 pb-28">
      <h1 className="typo-h1 text-strong">{t('title')}</h1>
      <GuideContent />
      <FeedbackMailLink />
    </div>
  );
}
