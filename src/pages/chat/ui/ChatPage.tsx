import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { ChatInfoPanel } from './ChatInfoPanel';
import { ChatRoom } from './ChatRoom';
import { ChatRoomList } from './ChatRoomList';
import {
  MOCK_ACTIVE_ROOM,
  MOCK_CHAT_ROOMS,
  MOCK_MESSAGES,
  MOCK_TODAY_ANIMALS,
} from '../model/mock';

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations('chat');

  // 로그인 사용자 전용 화면
  return { title: t('title'), robots: { index: false } };
}

export function ChatPage() {
  return (
    <div className="mx-auto grid h-[calc(100dvh-4.5rem)] w-full max-w-360 grid-cols-[280px_minmax(0,820px)_272px] gap-x-7">
      <ChatRoomList rooms={MOCK_CHAT_ROOMS} activeRoomId={MOCK_ACTIVE_ROOM.id} />
      <ChatRoom
        room={MOCK_ACTIVE_ROOM}
        messages={MOCK_MESSAGES}
        todayAnimals={MOCK_TODAY_ANIMALS}
      />
      <ChatInfoPanel animals={MOCK_TODAY_ANIMALS} />
    </div>
  );
}
