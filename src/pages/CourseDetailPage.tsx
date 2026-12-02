import { ArrowLeft, CalendarClock, Check, Clock, Info, Layers, UserCheck, Video } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link, useParams } from 'react-router-dom';
import { CardSkeletons } from '@/components/common/CardSkeleton';
import { CourseCard } from '@/components/common/CourseCard';
import { CourseIcon } from '@/components/common/CourseIcon';
import { ErrorState } from '@/components/common/ErrorState';
import { LevelBadges } from '@/components/common/LevelBadges';
import { NotFoundState } from '@/components/common/NotFoundState';
import { WhatsAppButton } from '@/components/common/WhatsAppButton';
import { Badge } from '@/components/ui/Badge';
import { LinkButton } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { useAsync } from '@/hooks/useAsync';
import { useSeo } from '@/hooks/useSeo';
import { getCourseBySlug, getRelatedCourses } from '@/services/courseService';
import { getTeachersByCourse } from '@/services/teacherService';
import { categoryAccent, OBJECTIVE_KEYS, TOPIC_KEYS } from '@/utils/accent';
import { cn } from '@/utils/cn';
import type { Course } from '@/types';

export default function CourseDetailPage() {
  const { slug = '' } = useParams();
  const { t } = useTranslation();
  const { data: course, loading, error, reload } = useAsync(() => getCourseBySlug(slug), [slug]);

  if (loading) {
    return (
      <Container className="py-16">
        <CardSkeletons count={3} />
      </Container>
    );
  }
  if (error) {
    return (
      <Container className="py-16">
        <ErrorState onRetry={reload} />
      </Container>
    );
  }
  if (!course) {
    return (
      <NotFoundState title={t('courses.detail.notFoundTitle')} text={t('courses.detail.notFoundText')}>
        <LinkButton to="/courses" size="lg">
          {t('common.backToCourses')}
        </LinkButton>
      </NotFoundState>
    );
  }
  return <CourseDetail course={course} />;
}

function CourseDetail({ course }: { course: Course }) {
  const { t } = useTranslation();
  const key = `courses.items.${course.id}`;
  const title = t(`${key}.title`);
  const accent = categoryAccent[course.category];

  useSeo(title, t(`${key}.short`));

  const { data: related } = useAsync(() => getRelatedCourses(course), [course.id]);
  const { data: teachers } = useAsync(() => getTeachersByCourse(course.id), [course.id]);

  const glance = [
    { icon: Layers, label: t('courses.detail.levels'), value: <LevelBadges levels={course.levels} /> },
    { icon: UserCheck, label: t('courses.detail.prerequisites'), value: <span>{t(`${key}.prerequisites`)}</span> },
    { icon: Video, label: t('courses.detail.method'), value: <span>{t('courses.detail.methodText')}</span> },
    { icon: Clock, label: t('courses.detail.duration'), value: <span>{t('courses.detail.durationText')}</span> },
  ];

  return (
    <>
      <section className={cn('border-b', accent.surface, accent.border)}>
        <Container className="py-10 sm:py-14">
          <Link
            to="/courses"
            className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-primary hover:underline"
          >
            <ArrowLeft aria-hidden="true" className="size-4 rtl:rotate-180" />
            {t('common.backToCourses')}
          </Link>

          <div className="mt-4 flex flex-col gap-6 sm:flex-row sm:items-center">
            <div className="flex size-20 shrink-0 items-center justify-center rounded-3xl bg-white text-primary shadow-card">
              <CourseIcon name={course.icon} className="size-10" />
            </div>
            <div>
              <h1 className="text-3xl sm:text-4xl">{title}</h1>
              <p className="mt-2 max-w-2xl text-lg text-ink">{t(`${key}.short`)}</p>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <WhatsAppButton kind="course" params={{ course: title }} size="lg">
              {t('courses.detail.enrollWhatsApp')}
            </WhatsAppButton>
            <LinkButton to={`/contact?course=${course.id}`} variant="secondary" size="lg">
              {t('courses.detail.enrollForm')}
            </LinkButton>
          </div>
        </Container>
      </section>

      <section className="bg-white py-12 sm:py-16">
        <Container className="grid gap-10 lg:grid-cols-[1fr_22rem]">
          <div className="space-y-10">
            <div>
              <h2 className="text-2xl">{t('courses.detail.overview')}</h2>
              <p className="mt-3 text-ink">{t(`${key}.description`)}</p>
            </div>

            <div>
              <h2 className="text-2xl">{t('courses.detail.objectives')}</h2>
              <ul className="mt-4 space-y-3">
                {OBJECTIVE_KEYS.map((o) => (
                  <li key={o} className="flex items-start gap-3">
                    <span className="mt-1 flex size-6 shrink-0 items-center justify-center rounded-full bg-mint text-primary">
                      <Check aria-hidden="true" className="size-4" />
                    </span>
                    <span className="text-ink-strong">{t(`${key}.objectives.${o}`)}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="text-2xl">{t('courses.detail.topics')}</h2>
              <ol className="mt-4 grid gap-3 sm:grid-cols-2">
                {TOPIC_KEYS.map((topic, i) => (
                  <li key={topic} className="flex items-start gap-3 rounded-2xl border border-line bg-paper p-4">
                    <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-semibold text-white">
                      {i + 1}
                    </span>
                    <span className="text-ink-strong">{t(`${key}.topics.${topic}`)}</span>
                  </li>
                ))}
              </ol>
            </div>

            <p className="flex items-start gap-2 text-sm text-muted">
              <Info aria-hidden="true" className="mt-1 size-4 shrink-0" />
              {t('courses.sampleNote')}
            </p>
          </div>

          <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
            <div className="rounded-3xl border border-line bg-paper p-6">
              <h2 className="text-xl">{t('courses.detail.glance')}</h2>
              <dl className="mt-5 space-y-5">
                {glance.map(({ icon: Icon, label, value }) => (
                  <div key={label} className="flex gap-3">
                    <Icon aria-hidden="true" className="mt-1 size-5 shrink-0 text-primary" />
                    <div className="text-sm">
                      <dt className="font-semibold text-ink-strong">{label}</dt>
                      <dd className="mt-1 text-ink">{value}</dd>
                    </div>
                  </div>
                ))}
              </dl>
              <div className="mt-6 flex flex-col gap-3">
                <WhatsAppButton kind="course" params={{ course: title }}>
                  {t('courses.detail.enrollWhatsApp')}
                </WhatsAppButton>
                <LinkButton to={`/contact?course=${course.id}`} variant="secondary">
                  <CalendarClock aria-hidden="true" className="size-5" />
                  {t('nav.enroll')}
                </LinkButton>
              </div>
            </div>

            {teachers && teachers.length > 0 && (
              <div className="rounded-3xl border border-line bg-white p-6">
                <h2 className="text-xl">{t('courses.detail.taughtBy')}</h2>
                <ul className="mt-4 space-y-2">
                  {teachers.map((teacher) => (
                    <li key={teacher.id}>
                      <Link
                        to={`/teachers/${teacher.slug}`}
                        className="flex min-h-11 flex-wrap items-center gap-2 text-primary hover:underline"
                      >
                        {t(`teachers.items.${teacher.id}.name`)}
                        {teacher.isDemo && <Badge tone="amber">{t('common.sampleProfile')}</Badge>}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </aside>
        </Container>
      </section>

      {related && related.length > 0 && (
        <section className="bg-paper py-12 sm:py-16">
          <Container>
            <h2 className="text-2xl">{t('courses.detail.related')}</h2>
            <ul className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((c) => (
                <li key={c.id}>
                  <CourseCard course={c} />
                </li>
              ))}
            </ul>
          </Container>
        </section>
      )}
    </>
  );
}
