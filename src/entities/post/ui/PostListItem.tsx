import Image from 'next/image';
import { Link } from '@/shared/i18n';
import { RoundImage } from '@/shared/ui/RoundImage';
import type { Post } from '../model/types';

type PostListItemProps = {
  post: Post;
};

export function PostListItem({ post }: PostListItemProps) {
  const thumbnail = post.imageUrls[0];

  return (
    <article className="border-b border-border">
      <Link href={`/community/${post.id}`} className="flex items-center gap-6 py-5.5">
        <div className="flex min-w-0 flex-1 flex-col gap-2">
          <h3 className="truncate typo-h4 text-strong">{post.title}</h3>
          <p className="line-clamp-2 typo-body-s text-body">{post.content}</p>
          <p className="flex items-center gap-2">
            <RoundImage src={post.author.avatarUrl} size={22} />
            <span className="typo-label-s text-body">{post.author.name}</span>
            <span className="typo-label-s text-primary">D+{post.author.days}</span>
            <span className="typo-caption text-disabled">· {post.timeLabel}</span>
            <span className="flex items-center gap-1 pl-2.5 typo-caption text-sub">
              <Image src="/icons/heart-16.svg" alt="" width={16} height={16} />
              {post.likeCount}
            </span>
            <span className="flex items-center gap-1 typo-caption text-sub">
              <Image src="/icons/chat-16.svg" alt="" width={16} height={16} />
              {post.commentCount}
            </span>
          </p>
        </div>
        {thumbnail && (
          <span className="relative size-30 shrink-0 overflow-hidden rounded-[18px]">
            <Image src={thumbnail} alt="" fill sizes="120px" className="object-cover" />
          </span>
        )}
      </Link>
    </article>
  );
}
