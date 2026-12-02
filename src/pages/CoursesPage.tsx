import { useMemo } from 'react';
import { Info, Search, SearchX } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useSearchParams } from 'react-router-dom';
import { CardSkeletons } from '@/components/common/CardSkeleton';
import { CourseCard } from '@/components/common/CourseCard';
import { ErrorState } from '@/components/common/ErrorState';
import { PageHero } from '@/components/common/PageHero';
import { Button } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { useAsync } from '@/hooks/useAsync';
import { useSeo } from '@/hooks/useSeo';
import { getCourses } from '@/services/courseService';
import type { Category, Level } from '@/types';
import { CATEGORIES, LEVELS } from '@/utils/accent';
import { cn } from '@/utils/cn';

/** Lowercase and strip diacritics so searches also match Arabic-script text with harakat. */
const normalize = (s: string) => s.normalize('NFKD').replace(/\p{M}/gu, '').toLowerCase().trim();

function Chip({ active, onClick, children }: { active: boolean; onClick: () => void; children: string }) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={cn(
        'min-h-10 rounded-full border px-4 text-sm font-medium transition-colors',
        active ? 'border-primary bg-primary text-white' : 'border-line bg-white text-ink hover:bg-primary-50',
      )}
    >
      {children}
    </button>
  );
}

export default function CoursesPage() {
  const { t } = useTranslation();
  useSeo(t('seo.courses.title'), t('seo.courses.description'));

  const [params, setParams] = useSearchParams();
  const query = params.get('q') ?? '';
  const category = (params.get('category') ?? 'all') as Category | 'all';
  const level = (params.get('level') ?? 'all') as Level | 'all';

  // Filters live in the URL (?q=&category=&level=) so a filtered list can be shared or bookmarked
  const update = (key: string, value: string) => {
    const next = new URLSearchParams(params);
    if (value && value !== 'all') next.set(key, value);
    else next.delete(key);
    setParams(next, { replace: true });
  };

  const { data, loading, error, reload } = useAsync(getCourses, []);

  const filtered = useMemo(() => {
    if (!data) return [];
    const q = normalize(query);
    return data.filter((course) => {
      if (category !== 'all' && course.category !== category) return false;
      if (level !== 'all' && !course.levels.includes(level)) return false;
      if (!q) return true;
      const haystack = normalize(
        `${t(`courses.items.${course.id}.title`)} ${t(`courses.items.${course.id}.short`)}`,
      );
      return haystack.includes(q);
    });
    // `t` changes when the language changes, which correctly re-runs the search
  }, [data, query, category, level, t]);

  const hasFilters = Boolean(query) || category !== 'all' || level !== 'all';

  return (
    <>
      <PageHero title={t('courses.title')} subtitle={t('courses.subtitle')} />

      <section className="bg-white py-12 sm:py-16">
        <Container>
          <div className="space-y-5 rounded-3xl border border-line bg-paper p-5 sm:p-6">
            <div>
              <label htmlFor="course-search" className="mb-1.5 block text-sm font-semibold text-ink-strong">
                {t('courses.searchLabel')}
              </label>
              <div className="relative">
                <Search aria-hidden="true" className="pointer-events-none absolute start-4 top-1/2 size-5 -translate-y-1/2 text-muted" />
                <input
                  id="course-search"
                  type="search"
                  value={query}
                  onChange={(e) => update('q', e.target.value)}
                  placeholder={t('courses.searchPlaceholder')}
                  className="min-h-12 w-full rounded-xl border border-line bg-white ps-12 pe-4 text-base text-ink-strong placeholder:text-muted/70 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/25"
                />
              </div>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              <fieldset>
                <legend className="mb-2 text-sm font-semibold text-ink-strong">{t('courses.subjectFilter')}</legend>
                <div className="flex flex-wrap gap-2">
                  <Chip active={category === 'all'} onClick={() => update('category', 'all')}>
                    {t('categories.all')}
                  </Chip>
                  {CATEGORIES.map((c) => (
                    <Chip key={c} active={category === c} onClick={() => update('category', c)}>
                      {t(`categories.${c}`)}
                    </Chip>
                  ))}
                </div>
              </fieldset>
              <fieldset>
                <legend className="mb-2 text-sm font-semibold text-ink-strong">{t('courses.levelFilter')}</legend>
                <div className="flex flex-wrap gap-2">
                  <Chip active={level === 'all'} onClick={() => update('level', 'all')}>
                    {t('levels.all')}
                  </Chip>
                  {LEVELS.map((l) => (
                    <Chip key={l} active={level === l} onClick={() => update('level', l)}>
                      {t(`levels.${l}`)}
                    </Chip>
                  ))}
                </div>
              </fieldset>
            </div>
          </div>

          <p className="mt-8 text-sm text-muted" role="status" aria-live="polite">
            {data && t('courses.resultsLabel', { total: filtered.length })}
          </p>

          <div className="mt-4">
            {loading && <CardSkeletons count={6} />}
            {error && <ErrorState onRetry={reload} />}
            {data && filtered.length > 0 && (
              <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {filtered.map((course) => (
                  <li key={course.id}>
                    <CourseCard course={course} />
                  </li>
                ))}
              </ul>
            )}
            {data && filtered.length === 0 && (
              <div className="mx-auto max-w-md rounded-3xl border border-line bg-paper p-10 text-center">
                <SearchX aria-hidden="true" className="mx-auto size-10 text-primary/60" />
                <h2 className="mt-4 text-xl">{t('courses.emptyTitle')}</h2>
                <p className="mt-2 text-sm text-muted">{t('courses.emptyText')}</p>
                {hasFilters && (
                  <Button className="mt-6" onClick={() => setParams({}, { replace: true })}>
                    {t('courses.reset')}
                  </Button>
                )}
              </div>
            )}
          </div>

          <p className="mt-10 flex items-start justify-center gap-2 text-center text-sm text-muted">
            <Info aria-hidden="true" className="mt-1 size-4 shrink-0" />
            {t('courses.sampleNote')}
          </p>
        </Container>
      </section>
    </>
  );
}
