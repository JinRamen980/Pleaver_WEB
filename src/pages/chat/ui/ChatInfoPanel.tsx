import { useTranslations } from 'next-intl';
import { RoundImage } from '@/shared/ui/RoundImage';
import type { TodayAnimal } from '../model/mock';

type ChatInfoPanelProps = {
  animals: TodayAnimal[];
};

export function ChatInfoPanel({ animals }: ChatInfoPanelProps) {
  const t = useTranslations('chat');

  return (
    <aside className="flex flex-col gap-3.5 pt-10 pl-3">
      <h2 className="typo-h4 text-strong">{t('todayAnimalsTitle')}</h2>
      <ul className="flex flex-col gap-3.5">
        {animals.map((animal) => (
          <li key={animal.id} className="flex items-center gap-3">
            <RoundImage src={animal.imageUrl} size={52} />
            <span className="flex flex-col gap-0.5">
              <span className="typo-label-l text-strong">{animal.name}</span>
              <span className="typo-caption text-sub">{animal.description}</span>
            </span>
          </li>
        ))}
      </ul>
      <h2 className="mt-4 typo-h4 text-strong">{t('replyRuleTitle')}</h2>
      <p className="typo-body-s text-body">{t('replyRule')}</p>
    </aside>
  );
}
