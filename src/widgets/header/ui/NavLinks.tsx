import { useTranslations } from 'next-intl';
import { Link } from '@/shared/i18n';
import { cn } from '@/shared/lib';

const NAV_ITEMS = [
  { href: '/', labelKey: 'home' },
  { href: '/chat', labelKey: 'chat' },
  { href: '/community', labelKey: 'community' },
] as const;

type NavLinksProps = {
  // 현재 경로. 아직 모르면(Suspense fallback) null
  pathname: string | null;
};

export function NavLinks({ pathname }: NavLinksProps) {
  const t = useTranslations('nav');

  return (
    <nav aria-label={t('label')}>
      <ul className="flex items-center gap-7">
        {NAV_ITEMS.map(({ href, labelKey }) => {
          const isActive =
            pathname !== null &&
            (pathname === href || (href !== '/' && pathname.startsWith(`${href}/`)));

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
