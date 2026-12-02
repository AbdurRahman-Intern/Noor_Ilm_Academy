import { useTranslation } from 'react-i18next';
import { isRouteErrorResponse, useRouteError } from 'react-router-dom';
import { LinkButton } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';

/** Last-resort error screen for unexpected routing / rendering errors. */
export default function RouteError() {
  const { t } = useTranslation();
  const error = useRouteError();
  if (import.meta.env.DEV) console.error(error);
  const is404 = isRouteErrorResponse(error) && error.status === 404;

  return (
    <main className="flex min-h-screen items-center bg-paper py-24">
      <Container className="max-w-xl text-center">
        <h1 className="text-3xl">{is404 ? t('notFound.title') : t('common.errorTitle')}</h1>
        <p className="mt-3 text-ink">{is404 ? t('notFound.text') : t('common.errorText')}</p>
        <div className="mt-8 flex justify-center">
          <LinkButton href="/" size="lg">
            {t('common.goHome')}
          </LinkButton>
        </div>
      </Container>
    </main>
  );
}
