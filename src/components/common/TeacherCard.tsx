import { ArrowRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { Badge } from '@/components/ui/Badge';
import { getLanguageName } from '@/i18n/languages';
import type { Teacher } from '@/types';
import { TeacherAvatar } from './TeacherAvatar';

export function TeacherCard({ teacher }: { teacher: Teacher }) {
  const { t } = useTranslation();
  const name = t(`teachers.items.${teacher.id}.name`);

  return (
    <article className="group relative flex h-full flex-col rounded-3xl border border-line bg-white p-6 shadow-card transition duration-300 hover:-translate-y-1 hover:shadow-lift">
      <div className="flex items-center gap-4">
        <TeacherAvatar photo={teacher.photo} alt={name} className="size-20 shrink-0 rounded-t-full rounded-b-2xl" />
        <div className="min-w-0">
          <h3 className="text-xl">{name}</h3>
          <p className="text-sm text-muted">{t(`teachers.items.${teacher.id}.role`)}</p>
        </div>
      </div>

      {teacher.isDemo && (
        <div className="mt-4">
          <Badge tone="amber">{t('common.sampleProfile')}</Badge>
        </div>
      )}

      <p className="mt-4 flex-1 text-sm text-ink">{t(`teachers.items.${teacher.id}.bio`)}</p>

      <dl className="mt-5 space-y-3 text-sm">
        <div>
          <dt className="font-semibold text-ink-strong">{t('common.subjects')}</dt>
          <dd className="mt-1.5 flex flex-wrap gap-1.5">
            {teacher.subjects.map((id) => (
              <Badge key={id} tone="mint">
                {t(`courses.items.${id}.title`)}
              </Badge>
            ))}
          </dd>
        </div>
        <div>
          <dt className="font-semibold text-ink-strong">{t('common.languages')}</dt>
          <dd className="text-muted">
            {teacher.languages.map((code, i) => (
              <span key={code}>
                {i > 0 && ' · '}
                <span lang={code}>{getLanguageName(code)}</span>
              </span>
            ))}
          </dd>
        </div>
        {teacher.experienceYears !== undefined && (
          <div className="text-muted">{t('common.experienceYears', { years: teacher.experienceYears })}</div>
        )}
      </dl>

      <Link
        to={`/teachers/${teacher.slug}`}
        className="mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-primary after:absolute after:inset-0 after:rounded-3xl after:content-['']"
      >
        {t('common.viewProfile')}
        <span className="sr-only">: {name}</span>
        <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1" />
      </Link>
    </article>
  );
}
