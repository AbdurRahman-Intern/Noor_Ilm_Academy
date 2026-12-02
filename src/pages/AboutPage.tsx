import { Compass, GraduationCap, HeartHandshake, Target, type LucideIcon } from 'lucide-react';
import { Check } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { FinalCta } from '@/components/common/FinalCta';
import { PageHero } from '@/components/common/PageHero';
import { StudyIllustration } from '@/components/common/StudyIllustration';
import { LinkButton } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { Reveal } from '@/components/ui/Reveal';
import { useSeo } from '@/hooks/useSeo';

const APPROACH = ['p1', 'p2', 'p3', 'p4'] as const;

const BLOCKS: Array<{ key: 'mission' | 'vision' | 'philosophy'; icon: LucideIcon; tint: string }> = [
  { key: 'mission', icon: Target, tint: 'bg-mint' },
  { key: 'vision', icon: Compass, tint: 'bg-mist' },
  { key: 'philosophy', icon: HeartHandshake, tint: 'bg-blush' },
];

export default function AboutPage() {
  const { t } = useTranslation();
  useSeo(t('seo.about.title'), t('seo.about.description'));

  return (
    <>
      <PageHero eyebrow={t('about.hero.eyebrow')} title={t('about.hero.title')} subtitle={t('about.hero.text')} />

      {/* Mission, vision, philosophy */}
      <section className="bg-white py-16 sm:py-24">
        <Container>
          <ul className="grid gap-6 md:grid-cols-3">
            {BLOCKS.map(({ key, icon: Icon, tint }, i) => (
              <li key={key}>
                <Reveal className="h-full" delay={i * 0.06}>
                  <div className={`h-full rounded-3xl p-7 ${tint}`}>
                    <div className="flex size-12 items-center justify-center rounded-2xl bg-white text-primary shadow-sm">
                      <Icon aria-hidden="true" className="size-6" />
                    </div>
                    <h2 className="mt-5 text-2xl">{t(`about.${key}.title`)}</h2>
                    <p className="mt-3 text-ink">{t(`about.${key}.text`)}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Teaching approach */}
      <section className="bg-paper py-16 sm:py-24">
        <Container className="grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <h2 className="text-3xl sm:text-4xl">{t('about.approach.title')}</h2>
            <ul className="mt-8 space-y-4">
              {APPROACH.map((key) => (
                <li key={key} className="flex items-start gap-3">
                  <span className="mt-1 flex size-6 shrink-0 items-center justify-center rounded-full bg-mint text-primary">
                    <Check aria-hidden="true" className="size-4" />
                  </span>
                  <span className="text-ink-strong">{t(`about.approach.points.${key}`)}</span>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="overflow-hidden rounded-[2rem] shadow-card">
              <StudyIllustration label={t('home.intro.imageAlt')} />
            </div>
          </Reveal>
        </Container>
      </section>

      {/* Teachers and scholars, accessible education */}
      <section className="bg-white py-16 sm:py-24">
        <Container className="grid gap-6 md:grid-cols-2">
          <Reveal className="h-full">
            <div className="h-full rounded-3xl border border-line bg-white p-8 shadow-card">
              <GraduationCap aria-hidden="true" className="size-8 text-primary" />
              <h2 className="mt-4 text-2xl">{t('about.teachers.title')}</h2>
              <p className="mt-3 text-ink">{t('about.teachers.text')}</p>
              <LinkButton to="/teachers" variant="soft" className="mt-6">
                {t('common.viewAllTeachers')}
              </LinkButton>
            </div>
          </Reveal>
          <Reveal className="h-full" delay={0.08}>
            <div className="h-full rounded-3xl border border-line bg-white p-8 shadow-card">
              <HeartHandshake aria-hidden="true" className="size-8 text-primary" />
              <h2 className="mt-4 text-2xl">{t('about.commitment.title')}</h2>
              <p className="mt-3 text-ink">{t('about.commitment.text')}</p>
              <LinkButton to="/courses" variant="soft" className="mt-6">
                {t('common.exploreCourses')}
              </LinkButton>
            </div>
          </Reveal>
        </Container>
      </section>

      <FinalCta title={t('about.cta.title')} text={t('about.cta.text')} />
    </>
  );
}
