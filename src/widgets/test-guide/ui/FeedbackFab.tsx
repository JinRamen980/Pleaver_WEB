import { useTranslations } from 'next-intl';
import { Link } from '@/shared/i18n';

// 어느 화면에서든 안내문·피드백 메일로 다시 갈 수 있는 버튼
export function FeedbackFab() {
  const t = useTranslations('guide');

  return (
    <Link
      href="/guide"
      className="fixed right-6 bottom-6 z-30 rounded-full bg-strong px-5 py-3 typo-label-m text-white shadow-raised transition-colors hover:bg-strong/85"
    >
      {t('fab')}
    </Link>
  );
}
