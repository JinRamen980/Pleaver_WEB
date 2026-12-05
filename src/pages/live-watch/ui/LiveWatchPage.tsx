import type { Metadata } from 'next';
import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { getTranslations } from 'next-intl/server';
import { LiveBadge } from '@/shared/ui/LiveBadge';
import { RoundImage } from '@/shared/ui/RoundImage';
import { LiveChatPanel } from './LiveChatPanel';
import { MOCK_LIVE_REPLAYS, MOCK_WATCH_LIVE } from '../model/mock';

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations('live');

  return { title: `${MOCK_WATCH_LIVE.title} · ${t('title')}` };
}

// 영상 위로 떠오르는 하트 (Figma 위치 그대로)
const FLOATING_HEARTS = [
  { src: '/icons/heart-float-34.svg', size: 34, top: 528, right: 54 },
  { src: '/icons/heart-float-26.svg', size: 26, top: 448, right: 32 },
  { src: '/icons/heart-float-22.svg', size: 22, top: 388, right: 86 },
  { src: '/icons/heart-white-18.svg', size: 18, top: 308, right: 50 },
];

// API 연동 전: 어떤 라이브를 열어도 목데이터 한 개를 보여 준다
export function LiveWatchPage() {
  const t = useTranslations('live');
  const live = MOCK_WATCH_LIVE;
  const actions = [
    { icon: '/icons/heart-white-18.svg', label: live.likeLabel, ariaLabel: t('like') },
    { icon: '/icons/gift-white-18.svg', label: t('gift') },
    { icon: '/icons/send-white-18.svg', label: t('share') },
  ];

  return (
    <div className="relative flex-1 overflow-hidden bg-[#241b19]">
      <Image
        src="/icons/live-glow-accent.svg"
        alt=""
        width={1160}
        height={960}
        className="pointer-events-none absolute -top-95 -right-67.5 max-w-none"
      />
      <Image
        src="/icons/live-glow-primary.svg"
        alt=""
        width={1160}
        height={1000}
        className="pointer-events-none absolute top-50 -left-25 max-w-none"
      />

      <div className="relative flex gap-5 py-7 pr-5 pl-[max(20px,calc((100%-1200px)/2))]">
        <div className="flex max-w-294 min-w-0 flex-1 flex-col">
          <div className="relative aspect-[1176/662] overflow-hidden rounded-[28px]">
            <Image
              src={live.imageUrl}
              alt=""
              fill
              priority
              sizes="1176px"
              className="object-cover"
            />
            <div className="absolute top-5 left-5 flex items-center gap-2">
              <LiveBadge />
              <span className="flex items-center gap-1 rounded-full bg-[rgb(36_27_25/0.5)] px-2.5 py-1 typo-caption text-white">
                <Image src="/icons/users-white-14.svg" alt="" width={14} height={14} />
                {live.viewerCount.toLocaleString()}
              </span>
            </div>
            {FLOATING_HEARTS.map((heart) => (
              <Image
                key={heart.src}
                src={heart.src}
                alt=""
                width={heart.size}
                height={heart.size}
                className="absolute"
                style={{ top: heart.top, right: heart.right }}
              />
            ))}
          </div>

          <div className="mt-6 flex items-center justify-between">
            <div className="flex items-center gap-3.5">
              <RoundImage
                src={live.shelterImageUrl}
                size={48}
                className="border-[2.5px] border-primary"
              />
              <div className="flex flex-col gap-1">
                <h1 className="typo-h3 text-white">{live.title}</h1>
                <p className="typo-body-s text-white/60">
                  {t('watchMeta', { shelter: live.shelterName, time: live.startTime })}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              {actions.map((action) => (
                <button
                  key={action.icon}
                  type="button"
                  aria-label={action.ariaLabel}
                  className="flex items-center gap-1.5 rounded-full bg-white/10 py-2.5 pr-[18px] pl-4 typo-label-m text-white transition-colors hover:bg-white/15"
                >
                  <Image src={action.icon} alt="" width={18} height={18} />
                  {action.label}
                </button>
              ))}
            </div>
          </div>
          <ul className="mt-3 flex items-center gap-2">
            {live.tags.map((tag) => (
              <li
                key={tag}
                className="rounded-full bg-white/8 px-3 py-[5px] typo-label-s text-white/80"
              >
                #{tag}
              </li>
            ))}
          </ul>

          <section className="mt-6 flex flex-col gap-3">
            <h2 className="typo-label-l text-white">{t('replays')}</h2>
            <ul className="flex gap-4">
              {MOCK_LIVE_REPLAYS.map((replay) => (
                <li key={replay.id} className="flex w-70 flex-col gap-2">
                  <div className="relative h-[130px] overflow-hidden rounded-[18px]">
                    <Image
                      src={replay.imageUrl}
                      alt=""
                      fill
                      sizes="280px"
                      className="object-cover"
                    />
                  </div>
                  <p className="flex items-center justify-between">
                    <span className="typo-label-s text-white/90">{replay.title}</span>
                    <span className="typo-caption text-white/50">{replay.dateLabel}</span>
                  </p>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <LiveChatPanel />
      </div>
    </div>
  );
}
