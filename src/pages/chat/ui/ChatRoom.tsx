import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { RoundImage } from '@/shared/ui/RoundImage';
import { ChatComposer } from './ChatComposer';
import { ChatMessageItem } from './ChatMessageItem';
import { MOCK_ACTIVE_ROOM } from '../model/mock';
import type { ChatMessage, TodayAnimal } from '../model/mock';

type ChatRoomProps = {
  room: typeof MOCK_ACTIVE_ROOM;
  messages: ChatMessage[];
  todayAnimals: TodayAnimal[];
};

export function ChatRoom({ room, messages, todayAnimals }: ChatRoomProps) {
  const t = useTranslations('chat');

  return (
    <section aria-label={room.shelterName} className="flex min-h-0 flex-col bg-surface">
      <header className="mt-2 flex h-21 shrink-0 items-center justify-between px-8">
        <div className="flex items-center gap-3">
          <RoundImage src={room.imageUrl} size={44} />
          <div className="flex flex-col gap-0.5">
            <span className="flex items-center gap-1">
              <h2 className="typo-label-l text-strong">{room.shelterName}</h2>
              <Image src="/icons/verified.svg" alt={t('verified')} width={16} height={16} />
            </span>
            <p className="typo-caption text-sub">
              {t('roomMeta', { members: room.memberCount, days: room.mySponsorDays })}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-4.5">
          <span className="flex items-center gap-1.5 typo-caption text-sub">
            {t('todayAnimals')}
            {todayAnimals.map((animal) => (
              <RoundImage key={animal.id} src={animal.imageUrl} size={28} />
            ))}
          </span>
          <button type="button" aria-label={t('search')}>
            <Image src="/icons/search-22.svg" alt="" width={22} height={22} />
          </button>
          <button type="button" aria-label={t('more')}>
            <Image src="/icons/more-22.svg" alt="" width={22} height={22} />
          </button>
        </div>
      </header>

      <div className="min-h-0 flex-1 overflow-y-auto px-10 pt-4 pb-4">
        <p className="mb-4.5 text-center typo-caption text-disabled">{room.dateLabel}</p>
        <ol className="flex flex-col gap-4.5">
          {messages.map((message) => (
            <ChatMessageItem
              key={message.id}
              message={message}
              shelterName={room.shelterName}
              shelterImageUrl={room.imageUrl}
            />
          ))}
        </ol>
      </div>

      <ChatComposer usedReplyCount={room.usedReplyCount} />
    </section>
  );
}
