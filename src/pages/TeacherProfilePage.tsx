import { ArrowLeft } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link, useParams } from 'react-router-dom';
import { CardSkeletons } from '@/components/common/CardSkeleton';
import { ErrorState } from '@/components/common/ErrorState';
import { NotFoundState } from '@/components/common/NotFoundState';
import { TeacherAvatar } from '@/components/common/TeacherAvatar';
import { WhatsAppButton } from '@/components/common/WhatsAppButton';
import { Badge } from '@/components/ui/Badge';
import { LinkButton } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { useAsync } from '@/hooks/useAsync';
import { useSeo } from '@/hooks/useSeo';
import { getLanguageName } from '@/i18n/languages';
import { getCourses } from '@/services/courseService';
import { getTeacherBySlug } from '@/services/teacherService';
import type { Teacher } from '@/types';

export default function TeacherProfilePage() {
  const { slug = '' } = useParams();
  const { t } = useTranslation();
  const { data: teacher, loading, error, reload } = useAsync(() => getTeacherBySlug(slug), [slug]);

  if (loading) {
    return (
      <Container className="py-16">
        <CardSkeletons count={2} />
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
  if (!teacher) {
    return (
      <NotFoundState title={t('teachers.notFoundTitle')} text={t('teachers.notFoundText')}>
        <LinkButton to="/teachers" size="lg">
          {t('common.backToTeachers')}
        </LinkButton>
      </NotFoundState>
    );
  }
  return <TeacherProfile teacher={teacher} />;
}

function TeacherProfile({ teacher }: { teacher: Teacher }) {
  const { t } = useTranslation();
  const key = `teachers.items.${teacher.id}`;
  const name = t(`${key}.name`);

  useSeo(name, t(`${key}.role`));

  // Resolve the teacher's course ids to full courses (for their links)
  const { data: allCourses } = useAsync(getCourses, []);
  const taught = (allCourses ?? []).filter((c) => teacher.subjects.includes(c.id));

  return (
    <>
      <section className="border-b border-line bg-paper">
        <Container className="py-10 sm:py-14">
          <Link to="/teachers" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-primary hover:underline">
            <ArrowLeft aria-hidden="true" className="size-4 rtl:rotate-180" />
            {t('common.backToTeachers')}
          </Link>

          <div className="mt-4 flex flex-col gap-6 sm:flex-row sm:items-center">
            <TeacherAvatar photo={teacher.photo} alt={name} className="size-32 shrink-0 rounded-t-full rounded-b-3xl" />
            <div>
              <h1 className="text-3xl sm:text-4xl">{name}</h1>
              <p className="mt-1 text-lg text-muted">{t(`${key}.role`)}</p>
              {teacher.isDemo && (
                <Badge tone="amber" className="mt-3">
                  {t('common.sampleProfile')}
                </Badge>
              )}
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-white py-12 sm:py-16">
        <Container className="grid gap-10 lg:grid-cols-[1fr_22rem]">
          <div className="space-y-8">
            <div>
              <h2 className="text-2xl">{t('teachers.about')}</h2>
              <p className="mt-3 text-ink">{t(`${key}.bio`)}</p>
            </div>

            <div>
              <h2 className="text-2xl">{t('teachers.teaches')}</h2>
              <ul className="mt-4 flex flex-wrap gap-2">
                {taught.map((course) => (
                  <li key={course.id}>
                    <Link
                      to={`/courses/${course.slug}`}
                      className="inline-flex min-h-10 items-center rounded-full border border-sage bg-mint px-4 text-sm font-medium text-primary transition-colors hover:bg-sage"
                    >
                      {t(`courses.items.${course.id}.title`)}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {teacher.isDemo && <p className="text-sm text-muted">{t('teachers.sampleNote')}</p>}
          </div>

          <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
            <div className="rounded-3xl border border-line bg-paper p-6">
              <dl className="space-y-5 text-sm">
                <div>
                  <dt className="font-semibold text-ink-strong">{t('common.languages')}</dt>
                  <dd className="mt-1 text-ink">
                    {teacher.languages.map((code, i) => (
                      <span key={code}>
                        {i > 0 && ' · '}
                        <span lang={code}>{getLanguageName(code)}</span>
                      </span>
                    ))}
                  </dd>
                </div>
                {teacher.experienceYears !== undefined && (
                  <div className="text-ink">{t('common.experienceYears', { years: teacher.experienceYears })}</div>
                )}
              </dl>
              <div className="mt-6 flex flex-col gap-3">
                <WhatsAppButton kind="teacher" params={{ teacher: name }}>
                  {t('teachers.messageTeacher')}
                </WhatsAppButton>
                <LinkButton to="/contact" variant="secondary">
                  {t('nav.enroll')}
                </LinkButton>
              </div>
            </div>
          </aside>
        </Container>
      </section>
    </>
  );
}
