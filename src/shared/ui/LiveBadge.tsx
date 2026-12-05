import Image from 'next/image';
import { cn } from '@/shared/lib';

type LiveBadgeProps = {
  className?: string;
};

// Figma Badge/Live — 방송 중 표시
export function LiveBadge({ className }: LiveBadgeProps) {
  return (
    <span
      className={cn(
        'flex shrink-0 items-center gap-1 rounded-full bg-primary px-2.5 py-1 typo-caption font-semibold text-white',
        className,
      )}
    >
      <Image src="/icons/dot-white-6.svg" alt="" width={6} height={6} />
      LIVE
    </span>
  );
}
