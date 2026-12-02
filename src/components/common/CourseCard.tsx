import { ArrowRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import type { Course } from '@/types';
import { categoryAccent } from '@/utils/accent';
import { cn } from '@/utils/cn';
import { CourseIcon } from './CourseIcon';
import { LevelBadges } from './LevelBadges';

export function CourseCard({ course }: { course: Course }) {
  const { t } = useTranslation();
  const accent = categoryAccent[course.category];

  return (
    <article
      className={cn(
        'group relative flex h-full flex-col gap-4 rounded-3xl border p-6 transition duration-300 hover:-translate-y-1 hover:shadow-lift',
        accent.surface,
        accent.border,
      )}
    >
      <div className="flex size-12 items-center justify-center rounded-2xl bg-white text-primary shadow-sm">
        <CourseIcon name={course.icon} />
      </div>

      <div className="flex-1">
        <h3 className="text-xl">{t(`courses.items.${course.id}.title`)}</h3>
        <p className="mt-2 text-sm text-ink">{t(`courses.items.${course.id}.short`)}</p>
      </div>

      <LevelBadges levels={course.levels} />

      {/* The link's ::after stretches over the whole card so the entire card is clickable */}
      <Link
        to={`/courses/${course.slug}`}
        className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-primary after:absolute after:inset-0 after:rounded-3xl after:content-['']"
      >
        {t('common.learnMore')}
        <span className="sr-only">: {t(`courses.items.${course.id}.title`)}</span>
        <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1" />
      </Link>
    </article>
  );
}
