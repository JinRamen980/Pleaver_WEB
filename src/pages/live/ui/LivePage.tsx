import type { Metadata } from 'next';
import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { getTranslations } from 'next-intl/server';
import { Link } from '@/shared/i18n';
import { LiveBadge } from '@/shared/ui/LiveBadge';
import { RoundImage } from '@/shared/ui/RoundImage';
import { MOCK_FEATURED_LIVE, MOCK_ON_AIR_LIVES, MOCK_SCHEDULED_LIVES } from '../model/mock';

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations('live');

  return { title: t('title'), description: t('description') };
}

function DarkBadge({ children }: { children: string }) {
  return (
    <span className="rounded-full bg-[rgb(31_26_25/0.55)] px-2.5 py-1 typo-caption font-semibold text-white">
      {children}
    </span>
  );
}

export function LivePage() {
  const t = useTranslations('live');
  const featured = MOCK_FEATURED_LIVE;

  return (
    <div className="mx-auto flex w-full max-w-300 flex-col pt-10 pb-20">
      <header className="flex flex-col gap-2">
        <h1 className="typo-h1 text-strong">{t('title')}</h1>
        <p className="typo-body-m text-sub">{t('description')}</p>
      </header>

      <h2 className="mt-[19px] flex items-center gap-2 typo-h3 text-strong">
        <LiveBadge />
        {t('onAir')}
      </h2>

      <div className="mt-3.5 flex gap-6">
        <Link href={`/live/${featured.id}`} className="group flex w-198 flex-col gap-3">
          <div className="relative h-[446px] overflow-hidden rounded-[28px]">
            <Image
              src={featured.imageUrl}
              alt=""
              fill
              priority
              sizes="792px"
              className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
            />
            <div className="absolute top-5 left-5 flex items-center gap-1.5">
              <LiveBadge />
              <DarkBadge>{t('viewersLong', { count: featured.viewerCount })}</DarkBadge>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <RoundImage src={featured.shelterImageUrl} size={40} />
            <div className="flex flex-col gap-0.5">
              <p className="typo-h3 text-strong">{featured.title}</p>
              <p className="typo-body-s text-sub">
                {t('airing', { shelter: featured.shelterName, minutes: featured.minutes })}
              </p>
            </div>
          </div>
        </Link>

        <ul className="flex w-96 flex-col gap-6">
          {MOCK_ON_AIR_LIVES.map((live) => (
            <li key={live.id}>
              <Link href={`/live/${live.id}`} className="group flex flex-col gap-2.5">
                <div className="relative h-54 overflow-hidden rounded-[22px]">
                  <Image
                    src={live.imageUrl}
                    alt=""
                    fill
                    sizes="384px"
                    className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                  <div className="absolute top-3.5 left-3.5 flex items-center gap-1.5">
                    <LiveBadge />
                    <DarkBadge>{t('viewers', { count: live.viewerCount })}</DarkBadge>
                  </div>
                </div>
                <p className="typo-label-l text-strong">{live.title}</p>
                <p className="typo-caption text-sub">{live.shelterName}</p>
              </Link>
            </li>
          ))}
        </ul>
      </div>

      <h2 className="mt-4 typo-h3 text-strong">{t('scheduled')}</h2>
      <ul className="mt-4 flex gap-6">
        {MOCK_SCHEDULED_LIVES.map((live) => (
          <li key={live.id} className="flex w-[282px] flex-col gap-2">
            <div className="relative h-[158px] overflow-hidden rounded-[20px]">
              <Image src={live.imageUrl} alt="" fill sizes="282px" className="object-cover" />
              <span className="absolute top-3 left-3">
                <DarkBadge>{live.timeLabel}</DarkBadge>
              </span>
            </div>
            <p className="typo-label-l text-strong">{live.title}</p>
            <p className="typo-caption text-sub">{live.shelterName}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
