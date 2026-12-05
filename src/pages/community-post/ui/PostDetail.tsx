'use client';

import { useParams } from 'next/navigation';
import { useFormatter, useTranslations } from 'next-intl';
import { usePost } from '@/entities/post';
import { Link } from '@/shared/i18n';

export function PostDetail() {
  const t = useTranslations('community');
  const format = useFormatter();
  const params = useParams<{ postId: string }>();
  const post = usePost(params?.postId ?? '');

  if (!post) {
    return (
      <div className="flex flex-col items-center gap-4 py-20">
        <p className="typo-body-m text-sub">{t('notFound')}</p>
        <Link href="/community" className="typo-label-m text-primary">
          {t('backToList')}
        </Link>
      </div>
    );
  }

  return (
    <article className="flex flex-col gap-7">
      <Link href="/community" className="w-fit typo-body-s text-sub hover:text-body">
        {t('backToList')}
      </Link>

      <header className="flex flex-col gap-4">
        <h1 className="typo-h1 text-strong">{post.title}</h1>
        <p className="flex items-center gap-1.5">
          <span className="typo-label-l text-strong">{post.authorName}</span>
          <span className="typo-caption text-sub">
            ·{' '}
            {format.dateTime(new Date(post.createdAt), {
              month: 'long',
              day: 'numeric',
              hour: 'numeric',
              minute: '2-digit',
            })}
          </span>
        </p>
      </header>

      <hr className="border-border" />

      <p className="typo-body-l whitespace-pre-line text-body">{post.content}</p>
    </article>
  );
}
