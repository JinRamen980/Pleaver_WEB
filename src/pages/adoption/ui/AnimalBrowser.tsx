'use client';

import Image from 'next/image';
import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { AnimalCard, type AnimalSpecies, MOCK_ANIMALS } from '@/entities/animal';
import { cn } from '@/shared/lib';

type SpeciesFilter = 'all' | AnimalSpecies;

const SPECIES_FILTERS: SpeciesFilter[] = ['all', 'dog', 'cat', 'etc'];
// 지역·나이·성별·정렬은 아직 형식만 있다
const DROPDOWN_KEYS = ['region', 'age', 'gender'] as const;
const LISTED_ANIMALS = MOCK_ANIMALS.filter((animal) => !animal.urgent);

export function AnimalBrowser() {
  const t = useTranslations('adoption');
  const [species, setSpecies] = useState<SpeciesFilter>('all');
  const animals =
    species === 'all'
      ? LISTED_ANIMALS
      : LISTED_ANIMALS.filter((animal) => animal.species === species);

  return (
    <section className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          {SPECIES_FILTERS.map((filter) => {
            const isSelected = filter === species;

            return (
              <button
                key={filter}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setSpecies(filter)}
                className={cn(
                  'flex h-9 items-center rounded-full px-4 typo-label-m transition-colors',
                  isSelected
                    ? 'bg-primary text-white shadow-cta'
                    : 'bg-muted text-body hover:bg-tint',
                )}
              >
                {t(`species.${filter}`)}
              </button>
            );
          })}
          {DROPDOWN_KEYS.map((key) => (
            <button
              key={key}
              type="button"
              className="flex h-9 items-center gap-1 rounded-full bg-surface pr-3 pl-4 typo-label-m text-body"
            >
              {t(key)}
              <Image src="/icons/chevron-down-16.svg" alt="" width={16} height={16} />
            </button>
          ))}
        </div>
        <button type="button" className="flex items-center gap-1 typo-label-m text-body">
          {t('sortLatest')}
          <Image src="/icons/chevron-down-16.svg" alt="" width={16} height={16} />
        </button>
      </div>

      {animals.length > 0 ? (
        <ul className="flex flex-wrap gap-5">
          {animals.map((animal) => (
            <li key={animal.id}>
              <AnimalCard animal={animal} likeLabel={t('like')} />
            </li>
          ))}
        </ul>
      ) : (
        <p className="py-20 text-center typo-body-m text-sub">{t('empty')}</p>
      )}
    </section>
  );
}
