import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { cn } from '@/shared/lib';
import { MAX_REPLY_COUNT, MAX_REPLY_LENGTH } from '../model/mock';

type ChatComposerProps = {
  usedReplyCount: number;
};

// 전송은 소켓 연동 때 붙인다. 지금은 입력 UI만 퍼블리싱
export function ChatComposer({ usedReplyCount }: ChatComposerProps) {
  const t = useTranslations('chat');
  const remaining = MAX_REPLY_COUNT - usedReplyCount;

  return (
    <form className="flex flex-col gap-2.5 px-8 pt-3 pb-6">
      <div className="flex items-center justify-between">
        <span className="flex items-center gap-1.25 typo-caption text-sub">
          {t('remainingReplies')}
          <span className="sr-only">{t('remainingCount', { count: remaining })}</span>
          {Array.from({ length: MAX_REPLY_COUNT }, (_, index) => (
            <span
              key={index}
              aria-hidden
              className={cn(
                'size-1.75 rounded-full',
                index < remaining ? 'bg-primary' : 'bg-border',
              )}
            />
          ))}
        </span>
        <span className="typo-caption text-disabled">0 / {MAX_REPLY_LENGTH}</span>
      </div>
      <div className="flex items-center gap-3">
        <button type="button" aria-label={t('attachImage')}>
          <Image src="/icons/image-24.svg" alt="" width={24} height={24} />
        </button>
        <label className="flex h-12.5 min-w-0 flex-1 items-center rounded-full bg-muted px-5">
          <span className="sr-only">{t('replyLabel')}</span>
          <input
            name="content"
            maxLength={MAX_REPLY_LENGTH}
            placeholder={t('replyPlaceholder')}
            className="w-full bg-transparent typo-body-m text-strong outline-none placeholder:text-disabled"
          />
        </label>
        <button
          type="submit"
          aria-label={t('send')}
          className="flex size-12.5 shrink-0 items-center justify-center rounded-full bg-primary"
        >
          <Image src="/icons/send-white.svg" alt="" width={20} height={20} />
        </button>
      </div>
    </form>
  );
}
