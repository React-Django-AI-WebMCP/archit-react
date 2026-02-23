import { useRouteError, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

export const ErrorBoundary = () => {
  const error = useRouteError();
  const navigate = useNavigate();
  const { t } = useTranslation('errors');

  const handleRetry = () => {
    window.location.reload();
  };

  const handleGoHome = () => {
    navigate('/home');
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 p-4">
      <h1 className="text-xl font-semibold">Something went wrong</h1>
      <p className="text-center text-sm text-gray-600">
        {error && typeof error === 'object' && 'message' in error
          ? String((error as { message: unknown }).message)
          : t('generic')}
      </p>
      <div className="flex gap-2">
        <button
          type="button"
          onClick={handleRetry}
          className="rounded bg-gray-800 px-4 py-2 text-white hover:bg-gray-700"
          aria-label="Retry"
        >
          Retry
        </button>
        <button
          type="button"
          onClick={handleGoHome}
          className="rounded border border-gray-300 px-4 py-2 hover:bg-gray-100"
          aria-label="Go home"
        >
          Go home
        </button>
      </div>
    </div>
  );
};
