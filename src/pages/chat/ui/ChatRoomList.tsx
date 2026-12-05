import { useTranslations } from 'next-intl';
import { cn } from '@/shared/lib';
import { RoundImage } from '@/shared/ui/RoundImage';
import type { ChatRoomSummary } from '../model/mock';

type ChatRoomListProps = {
  rooms: ChatRoomSummary[];
  activeRoomId: string;
};

export function ChatRoomList({ rooms, activeRoomId }: ChatRoomListProps) {
  const t = useTranslations('chat');

  return (
    <aside className="flex flex-col gap-1 pt-10">
      <h1 className="mb-3 typo-h2 text-strong">{t('title')}</h1>
      <ul className="flex flex-col gap-1">
        {rooms.map((room) => {
          const isActive = room.id === activeRoomId;

          return (
            <li key={room.id}>
              <button
                type="button"
                aria-current={isActive ? 'true' : undefined}
                className={cn(
                  'flex w-full items-center gap-3 rounded-[18px] p-3 text-left transition-colors',
                  isActive ? 'bg-surface' : 'hover:bg-surface/60',
                )}
              >
                <RoundImage src={room.imageUrl} size={44} />
                <span className="flex min-w-0 flex-1 flex-col gap-0.75">
                  <span className="flex items-center justify-between gap-2">
                    <span className="truncate typo-label-m text-strong">{room.shelterName}</span>
                    <span className="shrink-0 typo-caption text-disabled">{room.timeLabel}</span>
                  </span>
                  <span className="flex items-center justify-between gap-2">
                    <span className="truncate typo-body-s text-sub">{room.lastMessage}</span>
                    {room.unreadCount > 0 && (
                      <span
                        aria-label={t('unread', { count: room.unreadCount })}
                        className="shrink-0 rounded-full bg-primary px-1.5 py-px text-[11px] leading-[1.1] font-extrabold tracking-[-0.04em] text-primary-foreground"
                      >
                        {room.unreadCount}
                      </span>
                    )}
                  </span>
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </aside>
  );
}
