import { useTranslations } from 'next-intl';

export function HomePage() {
  const t = useTranslations();

  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-2 p-6">
      <h1 className="text-2xl font-bold">{t('common.appName')}</h1>
      <p className="text-muted-foreground">{t('home.welcome')}</p>
    </main>
  );
}
