import { useFormatter } from 'next-intl';
import { Link } from '@/shared/i18n';
import type { Post } from '../model/types';

type PostListItemProps = {
  post: Post;
};

export function PostListItem({ post }: PostListItemProps) {
  const format = useFormatter();

  return (
    <article className="border-b border-border">
      <Link href={`/community/${post.id}`} className="flex flex-col gap-2 py-5.5">
        <h3 className="truncate typo-h4 text-strong">{post.title}</h3>
        <p className="line-clamp-2 typo-body-s text-body">{post.content}</p>
        <p className="flex items-center gap-1.5">
          <span className="typo-label-s text-body">{post.authorName}</span>
          <span className="typo-caption text-disabled">
            · {format.dateTime(new Date(post.createdAt), { month: 'long', day: 'numeric' })}
          </span>
        </p>
      </Link>
    </article>
  );
}
