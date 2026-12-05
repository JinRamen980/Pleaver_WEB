import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { CreatePostForm } from '@/features/create-post';

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations('community');

  return { title: t('write'), robots: { index: false } };
}

export function CommunityWritePage() {
  return (
    <div className="mx-auto w-full max-w-190 pt-8 pb-20">
      <CreatePostForm />
    </div>
  );
}
