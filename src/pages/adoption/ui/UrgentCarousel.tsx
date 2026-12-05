'use client';

import Image from 'next/image';
import { useRef } from 'react';
import { useTranslations } from 'next-intl';
import { AnimalCard, MOCK_ANIMALS } from '@/entities/animal';

const URGENT_ANIMALS = MOCK_ANIMALS.filter((animal) => animal.urgent);
// 카드 너비(282) + 간격(20)
const SCROLL_STEP = 302;

export function UrgentCarousel() {
  const t = useTranslations('adoption');
  const listRef = useRef<HTMLUListElement>(null);

  const scroll = (direction: -1 | 1) => {
    listRef.current?.scrollBy({ left: direction * SCROLL_STEP, behavior: 'smooth' });
  };

  return (
    <section className="flex flex-col gap-5">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Image src="/icons/siren-primary-20.svg" alt="" width={20} height={20} />
          <div className="flex flex-col gap-0.5">
            <h2 className="typo-h3 text-strong">{t('urgentTitle')}</h2>
            <p className="typo-body-s text-body">{t('urgentDescription')}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button type="button" aria-label={t('prev')} onClick={() => scroll(-1)}>
            <Image src="/icons/chevron-left-18.svg" alt="" width={18} height={18} />
          </button>
          <button type="button" aria-label={t('next')} onClick={() => scroll(1)}>
            <Image src="/icons/chevron-right-18.svg" alt="" width={18} height={18} />
          </button>
        </div>
      </div>
      <ul
        ref={listRef}
        className="flex snap-x [scrollbar-width:none] gap-5 overflow-x-auto pb-2 [&::-webkit-scrollbar]:hidden"
      >
        {URGENT_ANIMALS.map((animal) => (
          <li key={animal.id} className="snap-start">
            <AnimalCard animal={animal} size="lg" likeLabel={t('like')} />
          </li>
        ))}
      </ul>
    </section>
  );
}
