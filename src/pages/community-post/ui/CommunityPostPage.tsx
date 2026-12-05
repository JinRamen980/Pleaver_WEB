import type { Metadata } from 'next';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { getTranslations } from 'next-intl/server';
import { getMockPost, MOCK_POSTS, PostAuthorAvatar } from '@/entities/post';
import { Link } from '@/shared/i18n';
import { Button } from '@/shared/ui/button';
import { PostCommentItem } from './PostCommentItem';

type CommunityPostPageProps = PageProps<'/[locale]/community/[postId]'>;

const CATEGORY_LABEL_KEYS = {
  ADOPTION_REVIEW: 'adoptionReview',
  FOSTER_INFO: 'fosterInfo',
  FREE: 'free',
} as const;

// 목데이터 기준으로 미리 렌더링한다. API 연동 때 'use cache' 페처로 바꾼다
export function generateStaticParams() {
  return MOCK_POSTS.map((post) => ({ postId: post.id }));
}

export async function generateMetadata({ params }: CommunityPostPageProps): Promise<Metadata> {
  const { postId } = await params;
  const post = getMockPost(postId);
  if (!post) return {};

  return { title: post.title, description: post.summary };
}

export async function CommunityPostPage({ params }: CommunityPostPageProps) {
  const { postId } = await params;
  const post = getMockPost(postId);
  if (!post) notFound();

  const t = await getTranslations('community');

  return (
    <article className="mx-auto flex w-full max-w-190 flex-col gap-7 pt-8 pb-20">
      <nav aria-label={t('breadcrumb')} className="flex items-center gap-1 typo-body-s">
        <Link href="/community" className="text-sub hover:text-body">
          {t('title')}
        </Link>
        <Image src="/icons/chevron-right-14.svg" alt="" width={14} height={14} />
        <span className="text-primary">
          {t(`categories.${CATEGORY_LABEL_KEYS[post.category]}`)}
        </span>
      </nav>

      <header className="flex flex-col gap-4">
        <h1 className="typo-h1 text-strong">{post.title}</h1>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <PostAuthorAvatar src={post.author.profileImageUrl} size={44} />
            <div className="flex flex-col gap-0.5">
              <span className="flex items-center gap-1.5">
                <span className="typo-label-l text-strong">{post.author.nickname}</span>
                <span className="typo-label-s text-primary">D+{post.author.sponsorDays}</span>
              </span>
              <span className="typo-caption text-sub">
                {t('postMeta', { date: post.dateLabel, views: post.viewCount })}
              </span>
            </div>
          </div>
          <Button variant="tint" size="pill-sm">
            {t('follow')}
          </Button>
        </div>
      </header>

      {post.imageUrls.length > 0 && (
        <div className="grid grid-cols-2 gap-3">
          {post.imageUrls.map((url) => (
            <div key={url} className="relative h-75 overflow-hidden rounded-[22px]">
              <Image src={url} alt={t('photoAlt')} fill sizes="374px" className="object-cover" />
            </div>
          ))}
        </div>
      )}

      <div className="flex flex-col gap-[1.6em] typo-body-l text-body">
        {post.paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>

      <ul className="flex items-center gap-2 typo-label-m text-primary">
        {post.tags.map((tag) => (
          <li key={tag}>#{tag}</li>
        ))}
      </ul>

      <div className="flex items-center gap-5 typo-label-m">
        <button type="button" className="flex items-center gap-1.5 text-primary">
          <Image src="/icons/heart-20.svg" alt={t('likes')} width={20} height={20} />
          {post.likeCount}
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

      <section aria-labelledby="comments-title" className="flex flex-col gap-7">
        <h2 id="comments-title" className="flex items-center gap-1.5 typo-h4">
          <span className="text-strong">{t('comments')}</span>
          <span className="text-primary">{post.commentCount}</span>
        </h2>
        <form className="flex items-center gap-2.5">
          <PostAuthorAvatar src="/images/kongi.jpg" size={36} />
          <label className="flex h-11 min-w-0 flex-1 items-center rounded-full bg-muted px-4.5">
            <span className="sr-only">{t('commentLabel')}</span>
            <input
              name="comment"
              placeholder={t('commentPlaceholder')}
              className="w-full bg-transparent typo-body-s text-strong outline-none placeholder:text-disabled"
            />
          </label>
        </form>
        <ul className="flex flex-col gap-7">
          {post.comments.map((comment) => (
            <PostCommentItem key={comment.id} comment={comment} />
          ))}
        </ul>
      </section>
    </article>
  );
}
