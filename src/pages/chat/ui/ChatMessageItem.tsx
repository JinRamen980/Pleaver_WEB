import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { RoundImage } from '@/shared/ui/RoundImage';
import type { ChatMessage } from '../model/mock';
import { MAX_REPLY_COUNT } from '../model/mock';

type ChatMessageItemProps = {
  message: ChatMessage;
  shelterName: string;
  shelterImageUrl: string;
};

function MessageTime({ label }: { label: string }) {
  return <span className="shrink-0 typo-caption text-disabled">{label}</span>;
}

export function ChatMessageItem({ message, shelterName, shelterImageUrl }: ChatMessageItemProps) {
  const t = useTranslations('chat');

  if (message.type === 'MY_REPLY') {
    return (
      <li className="flex items-end justify-end gap-2">
        <span className="flex flex-col items-end gap-0.5 typo-caption">
          <span className="text-primary">
            {t('replyCount', { current: message.replyIndex, max: MAX_REPLY_COUNT })}
          </span>
          <span className="text-disabled">{message.timeLabel}</span>
        </span>
        <p className="max-w-130 rounded-[22px] rounded-tr-[6px] bg-primary px-4.5 py-3.5 typo-body-l text-primary-foreground">
          {message.content}
        </p>
      </li>
    );
  }

  if (message.type === 'SHELTER_IMAGES') {
    // 같은 보호소의 연속 메시지라 프로필 없이 들여 쓴다 (40px 아바타 + 12px 간격)
    return (
      <li className="flex items-end gap-2 pl-13">
        <span className="flex items-center gap-2">
          {message.imageUrls.map((url) => (
            <span key={url} className="relative size-60 overflow-hidden rounded-[20px]">
              <Image src={url} alt={t('photoAlt')} fill sizes="240px" className="object-cover" />
            </span>
          ))}
        </span>
        <MessageTime label={message.timeLabel} />
      </li>
    );
  }

  return (
    <li className="flex items-start gap-3">
      <RoundImage src={shelterImageUrl} size={40} />
      <div className="flex flex-col gap-1.5">
        <span className="typo-label-s text-body">{shelterName}</span>
        <div className="flex items-end gap-2">
          <div className="flex max-w-139 flex-col items-start gap-2 rounded-[22px] rounded-tl-[6px] bg-muted px-4.5 py-3.5">
            {message.quote && (
              <span className="rounded-[10px] bg-surface px-3 py-1.5 typo-caption text-sub">
                {message.quote}
              </span>
            )}
            <p className="typo-body-l text-strong">{message.content}</p>
            {message.tags.length > 0 && (
              <span className="flex items-center gap-2 typo-label-m text-primary">
                {message.tags.map((tag) => (
                  <span key={tag}>#{tag}</span>
                ))}
              </span>
            )}
          </div>
          <MessageTime label={message.timeLabel} />
        </div>
      </div>
    </li>
  );
}
