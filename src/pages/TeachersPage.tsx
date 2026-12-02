import { Info } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { CardSkeletons } from '@/components/common/CardSkeleton';
import { ErrorState } from '@/components/common/ErrorState';
import { PageHero } from '@/components/common/PageHero';
import { TeacherCard } from '@/components/common/TeacherCard';
import { WhatsAppButton } from '@/components/common/WhatsAppButton';
import { LinkButton } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { useAsync } from '@/hooks/useAsync';
import { useSeo } from '@/hooks/useSeo';
import { getTeachers } from '@/services/teacherService';

export default function TeachersPage() {
  const { t } = useTranslation();
  useSeo(t('seo.teachers.title'), t('seo.teachers.description'));
  const { data, loading, error, reload } = useAsync(getTeachers, []);

  return (
    <>
      <PageHero title={t('teachers.title')} subtitle={t('teachers.subtitle')} />

      <section className="bg-white py-12 sm:py-16">
        <Container>
          {loading && <CardSkeletons count={3} />}
          {error && <ErrorState onRetry={reload} />}
          {data && (
            <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {data.map((teacher) => (
                <li key={teacher.id}>
                  <TeacherCard teacher={teacher} />
                </li>
              ))}
            </ul>
          )}

          {data?.some((x) => x.isDemo) && (
            <p className="mx-auto mt-8 flex max-w-xl items-start justify-center gap-2 text-center text-sm text-muted">
              <Info aria-hidden="true" className="mt-1 size-4 shrink-0" />
              {t('teachers.sampleNote')}
            </p>
          )}

          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <WhatsAppButton size="lg" />
            <LinkButton to="/contact" variant="secondary" size="lg">
              {t('nav.enroll')}
            </LinkButton>
          </div>
        </Container>
      </section>
    </>
  );
}
