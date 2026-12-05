import { useTranslations } from 'next-intl';
import { Link } from '@/shared/i18n';
import { cn } from '@/shared/lib';
import { buttonVariants } from '@/shared/ui/button';

const CATEGORY_KEYS = ['all', 'adoptionReview', 'fosterInfo', 'free', 'myPosts'] as const;

type CategoryKey = (typeof CATEGORY_KEYS)[number];

type CommunitySidebarProps = {
  activeCategory: CategoryKey;
};

// 게시판 필터는 API 연동 때 URL 검색 파라미터로 붙인다
export function CommunitySidebar({ activeCategory }: CommunitySidebarProps) {
  const t = useTranslations('community');

  return (
    <aside className="flex flex-col gap-1 pr-5">
      <h1 className="mb-4 typo-h2 text-strong">{t('title')}</h1>
      <nav aria-label={t('categoryLabel')}>
        <ul className="flex flex-col gap-1">
          {CATEGORY_KEYS.map((key) => {
            const isActive = key === activeCategory;

            return (
              <li key={key}>
                <Link
                  href="/community"
                  aria-current={isActive ? 'page' : undefined}
                  className={cn(
                    'flex items-center gap-2.5 py-2.5',
                    isActive ? 'typo-label-l text-strong' : 'typo-body-m text-sub hover:text-body',
                  )}
                >
                  {isActive && (
                    <span aria-hidden className="h-4.5 w-0.75 rounded-[2px] bg-primary" />
                  )}
                  {t(`categories.${key}`)}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
      <Link
        href="/community/write"
        className={cn(buttonVariants({ variant: 'cta', size: 'pill' }), 'mt-4 w-full')}
      >
        {t('write')}
      </Link>
    </aside>
  );
}
