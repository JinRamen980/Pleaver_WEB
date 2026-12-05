import { useTranslations } from 'next-intl';
import { PostAuthorAvatar, type PostComment } from '@/entities/post';
import { cn } from '@/shared/lib';

type PostCommentItemProps = {
  comment: PostComment;
  isReply?: boolean;
};

export function PostCommentItem({ comment, isReply = false }: PostCommentItemProps) {
  const t = useTranslations('community');

  return (
    <li className={cn('flex flex-col gap-7', isReply && 'pl-12')}>
      <div className="flex items-start gap-3">
        <PostAuthorAvatar src={comment.author.profileImageUrl} size={32} />
        <div className="flex min-w-0 flex-1 flex-col gap-1">
          <span className="flex items-center gap-1.5">
            <span className="typo-label-m text-strong">{comment.author.nickname}</span>
            <span className="typo-caption text-primary">D+{comment.author.sponsorDays}</span>
            <span className="typo-caption text-disabled">{comment.createdAtLabel}</span>
          </span>
          <p className="typo-body-m text-body">{comment.content}</p>
          <span className="flex items-center gap-3.5 typo-caption text-sub">
            <button type="button">{t('commentLikes', { count: comment.likeCount })}</button>
            <button type="button">{t('reply')}</button>
          </span>
        </div>
      </div>
      {comment.replies && comment.replies.length > 0 && (
        <ul className="flex flex-col gap-7">
          {comment.replies.map((reply) => (
            <PostCommentItem key={reply.id} comment={reply} isReply />
          ))}
        </ul>
      )}
    </li>
  );
}
