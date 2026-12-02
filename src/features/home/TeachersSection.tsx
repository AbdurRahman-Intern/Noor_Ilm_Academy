import { Info } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { CardSkeletons } from '@/components/common/CardSkeleton';
import { ErrorState } from '@/components/common/ErrorState';
import { TeacherCard } from '@/components/common/TeacherCard';
import { LinkButton } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { useAsync } from '@/hooks/useAsync';
import { getTeachers } from '@/services/teacherService';

export function TeachersSection() {
  const { t } = useTranslation();
  const { data, loading, error, reload } = useAsync(getTeachers, []);
  const hasDemo = data?.some((x) => x.isDemo);

  return (
    <section className="bg-white py-16 sm:py-24">
      <Container>
        <SectionHeading
          eyebrow={t('home.teachers.eyebrow')}
          title={t('home.teachers.title')}
          subtitle={t('home.teachers.subtitle')}
        />

        <div className="mt-12">
          {loading && <CardSkeletons count={3} />}
          {error && <ErrorState onRetry={reload} />}
          {data && (
            <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {data.map((teacher, i) => (
                <li key={teacher.id}>
                  <Reveal className="h-full" delay={i * 0.06}>
                    <TeacherCard teacher={teacher} />
                  </Reveal>
                </li>
              ))}
            </ul>
          )}
        </div>

        {hasDemo && (
          <p className="mx-auto mt-8 flex max-w-xl items-start justify-center gap-2 text-center text-sm text-muted">
            <Info aria-hidden="true" className="mt-1 size-4 shrink-0" />
            {t('home.teachers.note')}
          </p>
        )}

        <div className="mt-8 text-center">
          <LinkButton to="/teachers" variant="secondary" size="lg">
            {t('common.viewAllTeachers')}
          </LinkButton>
        </div>
      </Container>
    </section>
  );
}
