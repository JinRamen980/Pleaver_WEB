import type { Metadata } from 'next';
import { Suspense } from 'react';
import { getTranslations } from 'next-intl/server';
import { PostDetail } from './PostDetail';

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations('community');

  return { title: t('title') };
}

// 게시글이 브라우저에 저장돼 있어 본문은 클라이언트에서 그린다 (API 연동 전 임시)
export function CommunityPostPage() {
  return (
    <div className="mx-auto w-full max-w-190 pt-8 pb-20">
      <Suspense>
        <PostDetail />
      </Suspense>
    </div>
  );
}
