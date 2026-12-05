import Image from 'next/image';
import { cn } from '@/shared/lib';

type LogoProps = {
  className?: string;
};

// Figma Logo — 마크 + 워드마크
export function Logo({ className }: LogoProps) {
  return (
    <span className={cn('flex items-center gap-2', className)}>
      <Image src="/icons/logo-mark.svg" alt="" width={32} height={32} />
      <span className="font-logo text-[26px] leading-none font-extrabold tracking-[-0.02em] text-primary">
        Pleaver
      </span>
    </span>
  );
}
