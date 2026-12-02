import { useTranslation } from 'react-i18next';
import { CardSkeletons } from '@/components/common/CardSkeleton';
import { CourseCard } from '@/components/common/CourseCard';
import { ErrorState } from '@/components/common/ErrorState';
import { LinkButton } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { useAsync } from '@/hooks/useAsync';
import { getCourses } from '@/services/courseService';

export function CoursesSection() {
  const { t } = useTranslation();
  const { data, loading, error, reload } = useAsync(getCourses, []);

  return (
    <section id="courses" className="bg-paper py-16 sm:py-24">
      <Container>
        <SectionHeading
          eyebrow={t('home.courses.eyebrow')}
          title={t('home.courses.title')}
          subtitle={t('home.courses.subtitle')}
        />

        <div className="mt-12">
          {loading && <CardSkeletons count={6} />}
          {error && <ErrorState onRetry={reload} />}
          {data && (
            <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {data.map((course, i) => (
                <li key={course.id}>
                  <Reveal className="h-full" delay={(i % 3) * 0.06}>
                    <CourseCard course={course} />
                  </Reveal>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="mt-10 text-center">
          <LinkButton to="/courses" variant="secondary" size="lg">
            {t('common.viewAllCourses')}
          </LinkButton>
        </div>
      </Container>
    </section>
  );
}
