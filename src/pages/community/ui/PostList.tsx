'use client';

import { useTranslations } from 'next-intl';
import { PostListItem, usePosts } from '@/entities/post';

export function PostList() {
  const t = useTranslations('community');
  const posts = usePosts();

  if (posts.length === 0) {
    return <p className="py-20 text-center typo-body-m text-sub">{t('empty')}</p>;
  }

  return (
    <div className="flex flex-col">
      {posts.map((post) => (
        <PostListItem key={post.id} post={post} />
      ))}
    </div>
  );
}
