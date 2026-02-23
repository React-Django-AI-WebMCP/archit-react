import { useTranslation } from 'react-i18next';

export const HomePage = () => {
  const { t } = useTranslation('common');
  return (
    <main className="flex min-h-screen items-center justify-center p-4">
      <h1 className="text-2xl font-bold">{t('app.name')}</h1>
    </main>
  );
};
