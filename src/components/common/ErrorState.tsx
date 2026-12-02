import { AlertCircle } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Button } from '@/components/ui/Button';

/** Shown when a service call fails. */
export function ErrorState({ onRetry }: { onRetry?: () => void }) {
  const { t } = useTranslation();
  return (
    <div role="alert" className="mx-auto max-w-md rounded-3xl border border-red-200 bg-red-50 p-8 text-center">
      <AlertCircle aria-hidden="true" className="mx-auto size-8 text-red-700" />
      <h3 className="mt-3 text-lg">{t('common.errorTitle')}</h3>
      <p className="mt-1 text-sm text-ink">{t('common.errorText')}</p>
      {onRetry && (
        <Button className="mt-5" onClick={onRetry}>
          {t('common.retry')}
        </Button>
      )}
    </div>
  );
}
