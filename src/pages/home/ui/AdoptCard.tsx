import Image from 'next/image';
import type { AdoptAnimal } from '../model/mock';

type AdoptCardProps = {
  animal: AdoptAnimal;
};

export function AdoptCard({ animal }: AdoptCardProps) {
  return (
    <article className="flex w-56 flex-col gap-3 rounded-[28px] shadow-card">
      <div className="relative h-67 overflow-hidden rounded-3xl">
        <Image src={animal.imageUrl} alt="" fill sizes="224px" className="object-cover" />
        {animal.sticker && (
          <span className="absolute top-4 left-4 rounded-full bg-[rgb(43_33_28/0.72)] px-2.5 py-1 typo-caption font-semibold text-white">
            {animal.sticker}
          </span>
        )}
        {/* 찜하기는 아직 형식만 있다 */}
        <Image
          src="/icons/like-white.svg"
          alt=""
          width={25}
          height={26}
          className="absolute top-4 right-4"
        />
      </div>
      <div className="flex flex-col gap-1 px-1">
        <p className="flex items-center gap-1.5">
          <span className="typo-h4 text-strong">{animal.name}</span>
          <span className="rounded-full bg-muted px-[7px] py-0.5 typo-caption text-body">
            {animal.gender}
          </span>
        </p>
        <p className="typo-body-s text-body">{animal.description}</p>
        <p className="flex items-center gap-1 typo-caption text-sub">
          <Image src="/icons/pin-14.svg" alt="" width={14} height={14} />
          {animal.location}
        </p>
      </div>
    </article>
  );
}
