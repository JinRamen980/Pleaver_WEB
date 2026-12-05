import type { Metadata } from 'next';
import { useTranslations } from 'next-intl';
import { getTranslations } from 'next-intl/server';
import { MOCK_POPULAR_TAGS, MOCK_POSTS, PostListItem } from '@/entities/post';
import { cn } from '@/shared/lib';
import { CommunitySidebar } from './CommunitySidebar';

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations('community');

  return { title: t('title'), description: t('metaDescription') };
}

export function CommunityPage() {
  const t = useTranslations('community');

  return (
    <div className="mx-auto grid w-full max-w-300 grid-cols-[220px_minmax(0,620px)_280px] gap-x-10 pt-10 pb-20">
      <CommunitySidebar activeCategory="adoptionReview" />

      <section aria-labelledby="community-list-title">
        <div className="flex items-center justify-between pb-4">
          <h2 id="community-list-title" className="typo-h2 text-strong">
            {t('categories.adoptionReview')}
          </h2>
          <div className="flex items-center gap-3.5 typo-label-m">
            <button type="button" aria-pressed className="text-strong">
              {t('sortLatest')}
            </button>
            <button type="button" aria-pressed={false} className="text-disabled hover:text-sub">
              {t('sortPopular')}
            </button>
          </div>
        </div>
        <div className="flex flex-col">
          {MOCK_POSTS.map((post) => (
            <PostListItem key={post.id} post={post} />
          ))}
        </div>
      </section>

      <aside className="flex flex-col gap-3.5">
        <h2 className="typo-h4 text-strong">{t('popularTags')}</h2>
        <ul className="flex flex-wrap gap-2">
          {MOCK_POPULAR_TAGS.map((tag, index) => (
            <li key={tag}>
              <span
                className={cn(
                  'block rounded-full px-3.5 py-2 typo-label-s',
                  index === 0 ? 'bg-tint text-primary' : 'bg-muted text-body',
                )}
              >
                #{tag}
              </span>
            </li>
          ))}
        </ul>
      </aside>
    </div>
  );
}
