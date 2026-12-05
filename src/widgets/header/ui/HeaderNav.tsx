'use client';

import { useTranslations } from 'next-intl';
import { Link, usePathname } from '@/shared/i18n';
import { cn } from '@/shared/lib';

const NAV_ITEMS = [
  { href: '/chat', labelKey: 'chat' },
  { href: '/community', labelKey: 'community' },
] as const;

export function HeaderNav() {
  const t = useTranslations('nav');
  const pathname = usePathname();

  return (
    <nav aria-label={t('label')}>
      <ul className="flex items-center gap-7">
        {NAV_ITEMS.map(({ href, labelKey }) => {
          const isActive = pathname === href || pathname.startsWith(`${href}/`);

          return (
            <li key={href}>
              <Link
                href={href}
                aria-current={isActive ? 'page' : undefined}
                className={cn(
                  'block py-2 typo-label-l transition-colors',
                  isActive ? 'font-bold text-strong' : 'text-sub hover:text-body',
                )}
              >
                {t(labelKey)}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
