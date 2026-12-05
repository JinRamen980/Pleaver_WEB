import { useTranslations } from 'next-intl';
import { cn } from '@/shared/lib';
import { buttonVariants } from '@/shared/ui/button';
import { FEEDBACK_EMAIL } from '../config/feedback';

type FeedbackMailLinkProps = {
  className?: string;
};

// 메일 앱이 열리면서 받는 사람·제목·질문 양식이 채워진다
export function FeedbackMailLink({ className }: FeedbackMailLinkProps) {
  const t = useTranslations('guide');
  const questions = t.raw('questions') as { label: string; text: string }[];
  const body = questions.map(({ label }, index) => `${index + 1}. ${label}\n\n`).join('\n');
  const href = `mailto:${FEEDBACK_EMAIL}?subject=${encodeURIComponent(
    t('mailSubject'),
  )}&body=${encodeURIComponent(body)}`;

  return (
    <div className={cn('flex flex-col items-center gap-2', className)}>
      <a href={href} className={cn(buttonVariants({ variant: 'cta', size: 'pill-lg' }), 'w-full')}>
        {t('mailCta')}
      </a>
      <p className="typo-caption text-sub">{t('mailHint', { email: FEEDBACK_EMAIL })}</p>
    </div>
  );
}
