import type { Metadata } from 'next';
import { Suspense } from 'react';
import { getTranslations } from 'next-intl/server';
import { AnimalDetail } from './AnimalDetail';

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations('adoption');

  return { title: t('metaTitle') };
}

// 아이 정보가 목데이터라 상세는 클라이언트에서 경로로 찾아 그린다 (API 연동 전 임시)
export function AdoptionDetailPage() {
  return (
    <div className="mx-auto w-full max-w-300 pt-8 pb-20">
      <Suspense>
        <AnimalDetail />
      </Suspense>
    </div>
  );
}
