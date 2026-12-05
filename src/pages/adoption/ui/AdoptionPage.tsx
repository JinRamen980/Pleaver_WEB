import type { Metadata } from 'next';
import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { getTranslations } from 'next-intl/server';
import { AnimalBrowser } from './AnimalBrowser';
import { UrgentCarousel } from './UrgentCarousel';

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations('adoption');

  return { title: t('metaTitle'), description: t('description') };
}

// 입양을 기다리는 전체 아이 수 (API 연동 전 고정값)
const MOCK_TOTAL_COUNT = 1284;

// Figma Deco/Paws — 제목 옆 장식 발자국 (상자 크기·회전은 Figma 그대로)
const DECO_PAWS = [
  { size: 36, box: 46, left: 7.69, top: 30, rotate: 20 },
  { size: 28, box: 34, left: 90, top: 102.75, rotate: -15 },
  { size: 44, box: 61, left: 144.76, top: 40, rotate: 35 },
  { size: 32, box: 43, left: 250, top: 126.48, rotate: -25 },
  { size: 24, box: 28, left: 295.83, top: 20, rotate: 10 },
  { size: 22, box: 30, left: 130, top: 179, rotate: -30 },
  { size: 26, box: 28, left: 37.73, top: 170, rotate: 5 },
];

export function AdoptionPage() {
  const t = useTranslations('adoption');

  return (
    <div className="mx-auto flex w-full max-w-300 flex-col pt-10 pb-20">
      <header className="relative flex flex-col gap-2.5">
        <h1 className="flex items-end gap-3">
          <span className="typo-h1 text-strong">{t('title')}</span>
          <span className="text-[40px] leading-none font-extrabold tracking-[-0.03em] text-primary">
            {MOCK_TOTAL_COUNT.toLocaleString()}
          </span>
        </h1>
        <p className="typo-body-m text-sub">{t('description')}</p>
        <div aria-hidden className="pointer-events-none absolute -top-5.5 left-215 h-60 w-90">
          {DECO_PAWS.map((paw, index) => (
            <span
              key={paw.left}
              className="absolute flex items-center justify-center"
              style={{ left: paw.left, top: paw.top, width: paw.box, height: paw.box }}
            >
              <Image
                src={`/icons/deco-paw-${index}.svg`}
                alt=""
                width={paw.size}
                height={paw.size}
                style={{ rotate: `${paw.rotate}deg` }}
              />
            </span>
          ))}
        </div>
      </header>

      <div className="relative mt-[59px]">
        <UrgentCarousel />
      </div>

      <div className="mt-[65px]">
        <AnimalBrowser />
      </div>
    </div>
  );
}
