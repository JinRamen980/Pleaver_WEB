import type { Metadata } from 'next';
import { useTranslations } from 'next-intl';
import { getTranslations } from 'next-intl/server';
import { Link } from '@/shared/i18n';
import { cn } from '@/shared/lib';
import { buttonVariants } from '@/shared/ui/button';
import { PostList } from './PostList';

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations('community');

  return { title: t('title'), description: t('metaDescription') };
}

export function CommunityPage() {
  const t = useTranslations('community');

  return (
    <div className="mx-auto grid w-full max-w-300 grid-cols-[220px_minmax(0,620px)] gap-x-10 pt-10 pb-20">
      <aside className="flex flex-col gap-5 pr-5">
        <h1 className="typo-h2 text-strong">{t('title')}</h1>
        <Link
          href="/community/write"
          className={cn(buttonVariants({ variant: 'cta', size: 'pill' }), 'w-full')}
        >
          {t('write')}
        </Link>
      </aside>

      <section aria-labelledby="community-list-title">
        <h2 id="community-list-title" className="pb-4 typo-h2 text-strong">
          {t('allPosts')}
        </h2>
        <PostList />
      </section>
    </div>
  );
}
