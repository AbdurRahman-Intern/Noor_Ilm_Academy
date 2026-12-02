import { useTranslation } from 'react-i18next';
import { NotFoundState } from '@/components/common/NotFoundState';
import { LinkButton } from '@/components/ui/Button';
import { useSeo } from '@/hooks/useSeo';

export default function NotFoundPage() {
  const { t } = useTranslation();
  useSeo(t('seo.notFound.title'), t('seo.notFound.description'));

  return (
    <NotFoundState title={t('notFound.title')} text={t('notFound.text')}>
      <LinkButton to="/" size="lg">
        {t('common.goHome')}
      </LinkButton>
      <LinkButton to="/courses" variant="secondary" size="lg">
        {t('common.exploreCourses')}
      </LinkButton>
    </NotFoundState>
  );
}
