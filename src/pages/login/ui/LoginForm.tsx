'use client';

import Image from 'next/image';
import type { FormEvent } from 'react';
import { useTranslations } from 'next-intl';
import { Link, useRouter } from '@/shared/i18n';
import { cn } from '@/shared/lib';
import { Button } from '@/shared/ui/button';

// 지금은 형식만 있는 로그인이라 어떤 방법을 눌러도 바로 후원 결제로 넘어간다
const NEXT_PATH = '/payment';

const SOCIAL_LOGINS = [
  {
    key: 'kakao',
    icon: '/icons/kakao.svg',
    iconSize: 20,
    className: 'bg-[#fee500] text-strong hover:bg-[#fee500]/85',
  },
  {
    key: 'naver',
    icon: '/icons/naver.svg',
    iconSize: 18,
    className: 'bg-[#03c75a] text-white hover:bg-[#03c75a]/85',
  },
  {
    key: 'google',
    icon: '/icons/google.svg',
    iconSize: 20,
    className: 'bg-white text-strong hover:bg-white/70',
  },
  {
    key: 'apple',
    icon: '/icons/apple.svg',
    iconSize: 20,
    className: 'bg-strong text-white hover:bg-strong/85',
  },
] as const;

const FIELD_CLASS =
  'h-12 w-full rounded-[14px] border-[1.5px] border-transparent bg-muted px-4 typo-body-m text-strong outline-none transition-colors placeholder:text-disabled focus:border-primary focus:bg-surface';

export function LoginForm() {
  const t = useTranslations('login');
  const router = useRouter();

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    router.push(NEXT_PATH);
  }

  return (
    <div className="mt-3 flex flex-col gap-3">
      {SOCIAL_LOGINS.map(({ key, icon, iconSize, className }) => (
        <Link
          key={key}
          href={NEXT_PATH}
          className={cn(
            'flex h-13 items-center justify-center gap-2.5 rounded-full typo-label-l transition-colors',
            className,
          )}
        >
          <Image src={icon} alt="" width={iconSize} height={iconSize} />
          {t(key)}
        </Link>
      ))}

      <div className="flex items-center gap-3 py-1.5">
        <span className="h-px flex-1 bg-border" />
        <span className="typo-caption text-sub">{t('orEmail')}</span>
        <span className="h-px flex-1 bg-border" />
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-3">
        <label className="flex flex-col gap-2">
          <span className="typo-label-m text-body">{t('email')}</span>
          <input
            type="email"
            name="email"
            autoComplete="email"
            placeholder={t('emailPlaceholder')}
            className={FIELD_CLASS}
          />
        </label>
        <label className="flex flex-col gap-2">
          <span className="typo-label-m text-body">{t('password')}</span>
          <input
            type="password"
            name="password"
            autoComplete="current-password"
            placeholder={t('passwordPlaceholder')}
            className={FIELD_CLASS}
          />
        </label>
        <Button type="submit" variant="cta" size="pill-lg" className="w-full">
          {t('submit')}
        </Button>
      </form>

      <p className="flex justify-center gap-3 typo-label-s">
        <Link href={NEXT_PATH} className="text-primary">
          {t('signUp')}
        </Link>
        <span aria-hidden className="text-disabled">
          ·
        </span>
        <Link href={NEXT_PATH} className="text-sub">
          {t('findPassword')}
        </Link>
      </p>
    </div>
  );
}
