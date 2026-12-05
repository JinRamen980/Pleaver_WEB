'use client';

import Image from 'next/image';
import { type FormEvent, useState } from 'react';
import { useTranslations } from 'next-intl';
import { cn } from '@/shared/lib';
import { RoundImage } from '@/shared/ui/RoundImage';
import { type LiveChatMessage, MOCK_LIVE_CHAT, MOCK_WATCH_LIVE } from '../model/mock';

// 실시간 채팅 (API 연동 전: 입력한 응원이 목록에만 붙는다)
export function LiveChatPanel() {
  const t = useTranslations('live');
  const [messages, setMessages] = useState<LiveChatMessage[]>(MOCK_LIVE_CHAT);
  const [draft, setDraft] = useState('');

  const send = (content: string) => {
    setMessages((prev) => [
      ...prev,
      { id: crypto.randomUUID(), author: t('me'), avatarUrl: '/images/kongi.jpg', content },
    ]);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const content = draft.trim();
    if (!content) return;
    send(content);
    setDraft('');
  };

  return (
    <aside className="flex h-[952px] w-86 shrink-0 flex-col overflow-hidden rounded-[28px] bg-white/6">
      <div className="flex items-center justify-between px-5 pt-[18px] pb-4">
        <h2 className="typo-label-l text-white">{t('chat')}</h2>
        <p className="typo-caption text-white/50">
          {t('members', { count: MOCK_WATCH_LIVE.viewerCount })}
        </p>
      </div>
      <ul className="flex min-h-0 flex-1 flex-col justify-end gap-3 overflow-y-auto px-4 pt-3">
        {messages.map((message) => (
          <li
            key={message.id}
            className={cn(
              'flex gap-2',
              message.isShelter && 'rounded-2xl bg-[rgb(242_119_110/0.18)] p-2.5',
            )}
          >
            <RoundImage src={message.avatarUrl} size={28} />
            <div className="flex min-w-0 flex-1 flex-col gap-0.5">
              <p
                className={cn(
                  'typo-label-s',
                  message.isShelter ? 'text-[#f9bd91]' : 'text-white/50',
                )}
              >
                {message.author}
              </p>
              <p className="typo-body-s break-words text-white/92">{message.content}</p>
            </div>
          </li>
        ))}
      </ul>
      <form onSubmit={handleSubmit} className="flex items-center gap-2 px-3.5 pt-3.5 pb-4">
        <input
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          placeholder={t('chatPlaceholder')}
          aria-label={t('chatPlaceholder')}
          className="h-11 min-w-0 flex-1 rounded-full bg-white/8 px-4 typo-body-s text-white outline-none placeholder:text-white/40"
        />
        <button type="button" aria-label={t('sendCheer')} onClick={() => send('❤️')}>
          <Image src="/icons/heart-white-20.svg" alt="" width={20} height={20} />
        </button>
      </form>
    </aside>
  );
}
