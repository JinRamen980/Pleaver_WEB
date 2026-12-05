'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { CURRENT_USER, POST_CATEGORIES, PostListItem, usePosts, type Post } from '@/entities/post';
import { Link } from '@/shared/i18n';
import { cn } from '@/shared/lib';
import { buttonVariants } from '@/shared/ui/button';

const BOARDS = ['all', ...POST_CATEGORIES, 'mine'] as const;
type Board = (typeof BOARDS)[number];

const SORTS = ['latest', 'popular'] as const;
type Sort = (typeof SORTS)[number];

function filterPosts(posts: Post[], board: Board) {
  if (board === 'all') return posts;
  if (board === 'mine') return posts.filter((post) => post.author.name === CURRENT_USER.name);
  return posts.filter((post) => post.category === board);
}

export function CommunityBoard() {
  const t = useTranslations('community');
  const posts = usePosts();
  const [board, setBoard] = useState<Board>('adoption');
  const [sort, setSort] = useState<Sort>('latest');

  const filtered = filterPosts(posts, board);
  const visiblePosts =
    sort === 'popular' ? [...filtered].sort((a, b) => b.likeCount - a.likeCount) : filtered;

  return (
    <div className="flex flex-1 gap-15">
      <nav aria-label={t('boardLabel')} className="flex w-50 shrink-0 flex-col gap-1">
        <h1 className="mb-5 typo-h2 text-strong">{t('title')}</h1>
        {BOARDS.map((item) => {
          const isActive = item === board;

          return (
            <button
              key={item}
              type="button"
              aria-pressed={isActive}
              onClick={() => setBoard(item)}
              className={cn(
                'flex items-center gap-2.5 py-2.5 text-left',
                isActive ? 'typo-label-l text-strong' : 'typo-body-m text-sub hover:text-body',
              )}
            >
              {isActive && <span className="h-4.5 w-[3px] rounded-[2px] bg-primary" />}
              {t(`boards.${item}`)}
            </button>
          );
        })}
        <Link
          href="/community/write"
          className={cn(buttonVariants({ variant: 'cta', size: 'pill' }), 'mt-5 w-full')}
        >
          {t('write')}
        </Link>
      </nav>

      <section aria-labelledby="community-list-title" className="w-155 shrink-0">
        <div className="flex items-center justify-between pb-4">
          <h2 id="community-list-title" className="typo-h2 text-strong">
            {t(`boards.${board}`)}
          </h2>
          <div className="flex items-center gap-3.5 typo-label-m">
            {SORTS.map((item) => (
              <button
                key={item}
                type="button"
                aria-pressed={item === sort}
                onClick={() => setSort(item)}
                className={item === sort ? 'text-strong' : 'text-disabled hover:text-sub'}
              >
                {t(`sorts.${item}`)}
              </button>
            ))}
          </div>
        </div>

        {visiblePosts.length === 0 ? (
          <p className="py-20 text-center typo-body-m text-sub">{t('empty')}</p>
        ) : (
          visiblePosts.map((post) => <PostListItem key={post.id} post={post} />)
        )}
      </section>
    </div>
  );
}
