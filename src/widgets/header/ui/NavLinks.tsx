import { useTranslations } from 'next-intl';
import { Link } from '@/shared/i18n';
import { cn } from '@/shared/lib';

// 보호소 화면은 아직 없어 가장 가까운 화면으로 보낸다
const NAV_ITEMS = [
  { href: '/', labelKey: 'home', activePaths: ['/'] },
  { href: '/payment', labelKey: 'shelters', activePaths: ['/payment'] },
  { href: '/chat', labelKey: 'chat', activePaths: ['/chat'] },
  { href: '/adoption', labelKey: 'adoption', activePaths: ['/adoption'] },
  { href: '/live', labelKey: 'live', activePaths: ['/live'] },
  { href: '/community', labelKey: 'community', activePaths: ['/community'] },
] as const;

type NavLinksProps = {
  // 현재 경로. 아직 모르면(Suspense fallback) null
  pathname: string | null;
};

function isActivePath(pathname: string, path: string) {
  return pathname === path || (path !== '/' && pathname.startsWith(`${path}/`));
}

export function NavLinks({ pathname }: NavLinksProps) {
  const t = useTranslations('nav');

  return (
    <nav aria-label={t('label')}>
      <ul className="flex items-center gap-7">
        {NAV_ITEMS.map(({ href, labelKey, activePaths }) => {
          const isActive =
            pathname !== null && activePaths.some((path) => isActivePath(pathname, path));

          return (
            <li key={labelKey}>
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
