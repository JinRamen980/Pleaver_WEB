import Image from 'next/image';
import { Link } from '@/shared/i18n';
import { cn } from '@/shared/lib';
import type { Animal } from '../model/types';

type AnimalCardProps = {
  animal: Animal;
  // lg: 긴급 공고(282px), md: 일반 목록(224px)
  size?: 'lg' | 'md';
  likeLabel: string;
};

// Figma Adopt Card
export function AnimalCard({ animal, size = 'md', likeLabel }: AnimalCardProps) {
  const isLarge = size === 'lg';
  const description = isLarge
    ? [animal.breed, animal.age, animal.weight].join(' · ')
    : [animal.breed, animal.age].join(' · ');

  return (
    <article
      className={cn(
        'relative flex flex-col gap-3 rounded-[28px] shadow-card',
        isLarge ? 'w-[282px]' : 'w-56',
      )}
    >
      <Link href={`/adoption/${animal.id}`} className="group flex flex-col gap-3">
        <div className={cn('relative overflow-hidden rounded-3xl', isLarge ? 'h-84' : 'h-67')}>
          <Image
            src={animal.imageUrls[0]}
            alt=""
            fill
            sizes={isLarge ? '282px' : '224px'}
            className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />
          {isLarge && animal.sticker && (
            <span className="absolute top-4 left-4 rounded-full bg-[rgb(43_33_28/0.72)] px-2.5 py-1 typo-caption font-semibold text-white">
              {animal.sticker}
            </span>
          )}
        </div>
        <div className="flex flex-col gap-1 px-1">
          <p className="flex items-center gap-1.5">
            <span className={cn('text-strong', isLarge ? 'typo-h3' : 'typo-h4')}>
              {animal.name}
            </span>
            <span className="rounded-full bg-muted px-[7px] py-0.5 typo-caption text-body">
              {animal.gender}
            </span>
          </p>
          <p className="typo-body-s text-body">{description}</p>
          <p className="flex items-center gap-1 typo-caption text-sub">
            <Image src="/icons/pin-14.svg" alt="" width={14} height={14} />
            {animal.location}
          </p>
        </div>
      </Link>
      {/* 찜하기는 아직 형식만 있다 */}
      <button type="button" aria-label={likeLabel} className="absolute top-4 right-4">
        <Image src="/icons/like-white.svg" alt="" width={25} height={26} />
      </button>
    </article>
  );
}
