'use client';

import Image from 'next/image';
import { useParams } from 'next/navigation';
import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { getMockAnimal } from '@/entities/animal';
import { Link } from '@/shared/i18n';
import { cn } from '@/shared/lib';
import { Button } from '@/shared/ui/button';
import { RoundImage } from '@/shared/ui/RoundImage';

export function AnimalDetail() {
  const t = useTranslations('adoption');
  const params = useParams<{ animalId: string }>();
  const animal = getMockAnimal(params?.animalId ?? '');
  const [photoIndex, setPhotoIndex] = useState(0);
  const [liked, setLiked] = useState(false);

  if (!animal) {
    return (
      <div className="flex flex-col items-center gap-4 py-20">
        <p className="typo-body-m text-sub">{t('notFound')}</p>
        <Link href="/adoption" className="typo-label-m text-primary">
          {t('backToList')}
        </Link>
      </div>
    );
  }

  const infos = [
    { label: t('info.breed'), value: animal.breed },
    { label: t('info.age'), value: animal.age },
    { label: t('info.weight'), value: animal.weight },
    { label: t('info.neutered'), value: animal.neutered },
    { label: t('info.vaccinated'), value: animal.vaccinated },
    { label: t('info.sheltered'), value: t('shelteredDays', { days: animal.shelteredDays }) },
  ];

  return (
    <div className="flex gap-15">
      <div className="flex w-155 shrink-0 flex-col gap-5">
        <div className="relative h-180 overflow-hidden rounded-[36px]">
          <Image
            src={animal.imageUrls[photoIndex]}
            alt={t('photoAlt', { name: animal.name, index: photoIndex + 1 })}
            fill
            priority
            sizes="620px"
            className="object-cover"
          />
          {animal.sticker && (
            <span className="absolute top-6 left-6 rounded-full bg-[rgb(43_33_28/0.72)] px-2.5 py-1 typo-caption font-semibold text-white">
              {animal.sticker}
            </span>
          )}
          <span className="absolute right-6 bottom-6 rounded-full bg-[rgb(31_26_25/0.55)] px-2.5 py-1 typo-caption font-semibold text-white">
            {t('photoCount', { current: photoIndex + 1, total: animal.imageUrls.length })}
          </span>
        </div>
        <ul className="flex gap-3">
          {animal.imageUrls.map((url, index) => (
            <li key={index}>
              <button
                type="button"
                aria-label={t('photoAlt', { name: animal.name, index: index + 1 })}
                aria-pressed={index === photoIndex}
                onClick={() => setPhotoIndex(index)}
                className={cn(
                  'relative block size-28 overflow-hidden rounded-[22px] transition-opacity',
                  index !== photoIndex && 'opacity-55 hover:opacity-80',
                )}
              >
                <Image src={url} alt="" fill sizes="112px" className="object-cover" />
              </button>
            </li>
          ))}
        </ul>
      </div>

      <div className="flex w-130 flex-col gap-7 pt-4">
        <div className="flex flex-col gap-2.5">
          <h1 className="flex items-center gap-3">
            <span className="text-[56px] leading-[1.1] font-extrabold tracking-[-0.04em] text-strong">
              {animal.name}
            </span>
            <span className="rounded-full bg-muted px-2.5 py-1 typo-label-s text-body">
              {animal.gender}
            </span>
          </h1>
          <p className="typo-body-l text-body">{animal.intro}</p>
        </div>

        {animal.urgentNotice && (
          <p className="flex items-center gap-2 typo-label-m text-body">
            <Image src="/icons/siren-body-20.svg" alt="" width={20} height={20} />
            {animal.urgentNotice}
          </p>
        )}

        <dl className="flex flex-wrap gap-y-[22px]">
          {infos.map((info) => (
            <div key={info.label} className="flex w-[173px] flex-col gap-1">
              <dt className="typo-caption text-sub">{info.label}</dt>
              <dd className="typo-h4 text-strong">{info.value}</dd>
            </div>
          ))}
        </dl>

        <section className="flex flex-col gap-3">
          <h2 className="typo-h4 text-strong">{t('traits')}</h2>
          <ul className="flex flex-wrap gap-2">
            {animal.traits.map((trait) => (
              <li
                key={trait}
                className="rounded-full bg-tint px-3.5 py-[7px] typo-label-s text-primary"
              >
                {trait}
              </li>
            ))}
          </ul>
        </section>

        <section className="flex flex-col gap-3">
          <h2 className="flex items-center gap-2.5 typo-h4 text-strong">
            <RoundImage src={animal.shelterImageUrl} size={32} />
            {t('shelterComment')}
          </h2>
          <p className="typo-body-l text-body">{animal.shelterComment}</p>
        </section>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            aria-label={t('like')}
            aria-pressed={liked}
            onClick={() => setLiked((prev) => !prev)}
            className={cn(
              'transition-transform active:scale-90',
              liked && 'drop-shadow-[0_0_4px_rgb(244_137_90/0.6)]',
            )}
          >
            <Image src="/icons/heart-24.svg" alt="" width={24} height={24} />
          </button>
          {/* 입양 신청서는 아직 없다 */}
          <Button variant="cta" size="pill-lg" className="h-14 flex-1">
            {t('apply', { name: animal.name })}
            <Image src="/icons/chevron-right-white-16.svg" alt="" width={16} height={16} />
          </Button>
        </div>

        <div className="flex items-center gap-3">
          <RoundImage src={animal.shelterImageUrl} size={40} />
          <div className="flex flex-col gap-0.5">
            <p className="flex items-center gap-1 typo-label-l text-strong">
              {animal.shelterName}
              <Image src="/icons/verified.svg" alt="" width={16} height={16} />
            </p>
            <p className="typo-caption text-sub">{animal.shelterMeta}</p>
          </div>
          <Link
            href="/community"
            className="flex items-center gap-0.5 pl-6 typo-label-m text-primary"
          >
            {t('shelterCommunity')}
            <Image src="/icons/chevron-right-primary-16.svg" alt="" width={16} height={16} />
          </Link>
        </div>
      </div>
    </div>
  );
}
