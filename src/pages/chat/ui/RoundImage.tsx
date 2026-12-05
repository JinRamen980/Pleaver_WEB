import Image from 'next/image';
import { cn } from '@/shared/lib';

type RoundImageProps = {
  src: string;
  size: number;
  className?: string;
};

// 채팅 화면의 원형 프로필 사진
export function RoundImage({ src, size, className }: RoundImageProps) {
  return (
    <span
      className={cn('relative block shrink-0 overflow-hidden rounded-full', className)}
      style={{ width: size, height: size }}
    >
      <Image src={src} alt="" fill sizes={`${size}px`} className="object-cover" />
    </span>
  );
}
