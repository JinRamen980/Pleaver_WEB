'use client';

import { useState, type FormEvent } from 'react';
import { useTranslations } from 'next-intl';
import { CURRENT_USER } from '@/entities/post';
import { cn } from '@/shared/lib';
import { RoundImage } from '@/shared/ui/RoundImage';
import { MOCK_COMMENTS, type PostComment } from '../model/mock';

type PostCommentsProps = {
  commentCount: number;
};

// 댓글 API 연동 전이라 새 댓글은 화면에만 잠깐 붙는다
export function PostComments({ commentCount }: PostCommentsProps) {
  const t = useTranslations('community');
  const [comments, setComments] = useState<PostComment[]>(MOCK_COMMENTS);
  const [draft, setDraft] = useState('');
  const addedCount = comments.length - MOCK_COMMENTS.length;

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const content = draft.trim();
    if (!content) return;

    setComments((prev) => [
      ...prev,
      { id: crypto.randomUUID(), author: CURRENT_USER, content, timeLabel: '방금', likeCount: 0 },
    ]);
    setDraft('');
  }

  return (
    <section aria-labelledby="comments-title" className="flex flex-col gap-7">
      <h2 id="comments-title" className="flex gap-1.5 typo-h4">
        <span className="text-strong">{t('comments')}</span>
        <span className="text-primary">{commentCount + addedCount}</span>
      </h2>

      <form onSubmit={handleSubmit} className="flex items-center gap-2.5">
        <RoundImage src={CURRENT_USER.avatarUrl} size={36} />
        <label className="flex-1">
          <span className="sr-only">{t('commentLabel')}</span>
          <input
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            placeholder={t('commentPlaceholder')}
            className="h-11 w-full rounded-full bg-muted px-4.5 typo-body-s text-strong outline-none placeholder:text-disabled"
          />
        </label>
      </form>

      <ul className="flex flex-col gap-7">
        {comments.map((comment) => (
          <li key={comment.id} className={cn('flex gap-3', comment.isReply && 'pl-12')}>
            <RoundImage src={comment.author.avatarUrl} size={32} />
            <div className="flex flex-1 flex-col gap-1">
              <p className="flex items-center gap-1.5">
                <span className="typo-label-m text-strong">{comment.author.name}</span>
                <span className="typo-caption text-primary">D+{comment.author.days}</span>
                <span className="typo-caption text-disabled">{comment.timeLabel}</span>
              </p>
              <p className="typo-body-m text-body">{comment.content}</p>
              <p className="flex gap-3.5 typo-caption text-sub">
                <span>{t('commentLikes', { count: comment.likeCount })}</span>
                <span>{t('reply')}</span>
              </p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
