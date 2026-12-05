import Image from 'next/image';

type PostAuthorAvatarProps = {
  src: string;
  size: number;
};

export function PostAuthorAvatar({ src, size }: PostAuthorAvatarProps) {
  return (
    <span
      className="relative shrink-0 overflow-hidden rounded-full"
      style={{ width: size, height: size }}
    >
      <Image src={src} alt="" fill sizes={`${size}px`} className="object-cover" />
    </span>
  );
}
