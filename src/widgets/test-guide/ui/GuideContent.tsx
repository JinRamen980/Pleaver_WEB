import type { ReactNode } from 'react';
import { useTranslations } from 'next-intl';

type Feature = { title: string; items: string[] };
type Question = { label: string; text: string };

const bold = (chunks: ReactNode) => <strong className="font-semibold text-strong">{chunks}</strong>;

// 테스트 참여자에게 보여 주는 안내문 (모달·안내 페이지 공용)
export function GuideContent() {
  const t = useTranslations('guide');
  const features = t.raw('features') as Feature[];
  const questions = t.raw('questions') as Question[];

  return (
    <div className="flex flex-col gap-8 typo-body-m text-body">
      <section className="flex flex-col gap-3">
        <p>{t.rich('intro1', { b: bold })}</p>
        <p>{t.rich('intro2', { b: bold })}</p>
        <p>{t('intro3')}</p>
        <p className="rounded-2xl bg-tint px-5 py-4 text-strong">{t.rich('intro4', { b: bold })}</p>
      </section>

      <section className="flex flex-col gap-3">
        <h3 className="typo-h3 text-strong">{t('visionTitle')}</h3>
        <p>{t('vision1')}</p>
        <p>{t('vision2')}</p>
        <p>{t('vision3')}</p>
        <ol className="mt-2 flex flex-col gap-4">
          {features.map((feature, index) => (
            <li key={feature.title} className="rounded-2xl bg-surface p-5 shadow-card">
              <p className="typo-h4 text-strong">
                {index + 1}. {feature.title}
              </p>
              <ul className="mt-2 flex list-disc flex-col gap-1 pl-5 typo-body-s">
                {feature.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </section>

      <section className="flex flex-col gap-3">
        <h3 className="typo-h3 text-strong">{t('feedbackTitle')}</h3>
        <p>{t('feedbackIntro')}</p>
        <ul className="flex flex-col gap-3">
          {questions.map((question) => (
            <li key={question.label} className="flex flex-col gap-0.5">
              <span className="typo-label-l text-primary">{question.label}</span>
              <span>{question.text}</span>
            </li>
          ))}
        </ul>
        <p>{t('feedbackOpen')}</p>
        <p>{t('feedbackThanks')}</p>
        <p className="typo-label-l text-strong">{t('closing')}</p>
      </section>
    </div>
  );
}
