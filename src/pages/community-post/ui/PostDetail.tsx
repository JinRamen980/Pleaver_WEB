'use client';

import Image from 'next/image';
import { useParams } from 'next/navigation';
import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { usePost } from '@/entities/post';
import { Link } from '@/shared/i18n';
import { Button } from '@/shared/ui/button';
import { RoundImage } from '@/shared/ui/RoundImage';
import { PostComments } from './PostComments';

export function PostDetail() {
  const t = useTranslations('community');
  const params = useParams<{ postId: string }>();
  const post = usePost(params?.postId ?? '');
  const [liked, setLiked] = useState(false);
  const [following, setFollowing] = useState(false);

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

  const createdAt = new Date(post.createdAt);

  return (
    <article className="flex flex-col gap-7">
      <nav aria-label={t('breadcrumb')} className="flex items-center gap-1 typo-body-s">
        <Link href="/community" className="text-sub hover:text-body">
          {t('title')}
        </Link>
        <Image src="/icons/chevron-right-14.svg" alt="" width={14} height={14} />
        <span className="text-primary">{t(`boards.${post.category}`)}</span>
      </nav>

      <header className="flex flex-col gap-4">
        <h1 className="typo-h1 text-strong">{post.title}</h1>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <RoundImage src={post.author.avatarUrl} size={44} />
            <div className="flex flex-col gap-0.5">
              <p className="flex items-center gap-1.5">
                <span className="typo-label-l text-strong">{post.author.name}</span>
                <span className="typo-label-s text-primary">D+{post.author.days}</span>
              </p>
              <p className="typo-caption text-sub">
                {t('postMeta', {
                  month: createdAt.getMonth() + 1,
                  day: createdAt.getDate(),
                  views: post.viewCount,
                })}
              </p>
            </div>
          </div>
          <Button
            variant="tint"
            size="pill-sm"
            aria-pressed={following}
            onClick={() => setFollowing((value) => !value)}
          >
            {following ? t('following') : t('follow')}
          </Button>
        </div>
      </header>

      {post.imageUrls.length > 0 && (
        <div className="flex gap-3">
          {post.imageUrls.map((src) => (
            <span key={src} className="relative h-75 w-93.5 overflow-hidden rounded-[22px]">
              <Image src={src} alt="" fill sizes="374px" className="object-cover" />
            </span>
          ))}
        </div>
      )}

      <p className="typo-body-l whitespace-pre-line text-body">{post.content}</p>

      {post.tags.length > 0 && (
        <p className="flex gap-2 typo-label-m text-primary">
          {post.tags.map((tag) => (
            <span key={tag}>#{tag}</span>
          ))}
        </p>
      )}

      <div className="flex items-center gap-5 typo-label-m">
        <button
          type="button"
          aria-pressed={liked}
          onClick={() => setLiked((value) => !value)}
          className="flex items-center gap-1.5 text-primary"
        >
          <Image src="/icons/heart-20.svg" alt={t('like')} width={20} height={20} />
          {post.likeCount + (liked ? 1 : 0)}
        </button>
        <span className="flex items-center gap-1.5 text-sub">
          <Image src="/icons/chat-20.svg" alt={t('comments')} width={20} height={20} />
          {post.commentCount}
        </span>
        <button type="button" className="flex items-center gap-1.5 text-sub">
          <Image src="/icons/send-20.svg" alt="" width={20} height={20} />
          {t('share')}
        </button>
      </div>

      <hr className="border-border" />

      <PostComments commentCount={post.commentCount} />
    </article>
  );
}
