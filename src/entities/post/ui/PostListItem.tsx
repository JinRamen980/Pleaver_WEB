import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { Link } from '@/shared/i18n';
import { PostAuthorAvatar } from './PostAuthorAvatar';
import type { Post } from '../model/types';

type PostListItemProps = {
  post: Post;
};

export function PostListItem({ post }: PostListItemProps) {
  const t = useTranslations('community');
  const [thumbnailUrl] = post.imageUrls;

  return (
    <article className="border-b border-border">
      <Link href={`/community/${post.id}`} className="flex items-center gap-6 py-5.5">
        <div className="flex min-w-0 flex-1 flex-col gap-2">
          <h3 className="truncate typo-h4 text-strong">{post.title}</h3>
          <p className="line-clamp-2 typo-body-s text-body">{post.summary}</p>
          <div className="flex items-center gap-2">
            <PostAuthorAvatar src={post.author.profileImageUrl} size={22} />
            <span className="typo-label-s text-body">{post.author.nickname}</span>
            <span className="typo-label-s text-primary">D+{post.author.sponsorDays}</span>
            <span className="typo-caption text-disabled">· {post.createdAtLabel}</span>
            <span className="flex items-center gap-1 pl-2.5 typo-caption text-sub">
              <Image src="/icons/heart-16.svg" alt={t('likes')} width={16} height={16} />
              {post.likeCount}
            </span>
            <span className="flex items-center gap-1 typo-caption text-sub">
              <Image src="/icons/chat-16.svg" alt={t('comments')} width={16} height={16} />
              {post.commentCount}
            </span>
          </div>
        </div>
        {thumbnailUrl && (
          <div className="relative size-30 shrink-0 overflow-hidden rounded-[18px]">
            <Image src={thumbnailUrl} alt="" fill sizes="120px" className="object-cover" />
          </div>
        )}
      </Link>
    </article>
  );
}
