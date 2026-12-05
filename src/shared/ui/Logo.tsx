import { cn } from '@/shared/lib';

type LogoProps = {
  className?: string;
};

// 워드마크만 쓴다 (캐릭터 마크는 사용하지 않기로 함)
export function Logo({ className }: LogoProps) {
  return (
    <span
      className={cn(
        'font-logo text-[26px] leading-none font-extrabold tracking-[-0.02em] text-primary',
        className,
      )}
    >
      Pleaver
    </span>
  );
}
