import { Check } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { StudyIllustration } from '@/components/common/StudyIllustration';
import { LinkButton } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHeading } from '@/components/ui/SectionHeading';

const POINTS = ['teach', 'who', 'how', 'commitment'] as const;

export function Intro() {
  const { t } = useTranslation();

  return (
    <section className="bg-white py-16 sm:py-24">
      <Container className="grid items-center gap-12 lg:grid-cols-2">
        <Reveal>
          <div className="overflow-hidden rounded-[2rem] shadow-card">
            <StudyIllustration label={t('home.intro.imageAlt')} />
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <SectionHeading align="start" eyebrow={t('home.intro.eyebrow')} title={t('home.intro.title')} />
          <p className="mt-6 text-ink">{t('home.intro.text')}</p>

          <ul className="mt-6 space-y-4">
            {POINTS.map((key) => (
              <li key={key} className="flex gap-3">
                <span className="mt-1 flex size-6 shrink-0 items-center justify-center rounded-full bg-mint text-primary">
                  <Check aria-hidden="true" className="size-4" />
                </span>
                <div>
                  <h3 className="text-base">{t(`home.intro.points.${key}.title`)}</h3>
                  <p className="text-sm text-muted">{t(`home.intro.points.${key}.text`)}</p>
                </div>
              </li>
            ))}
          </ul>

          <LinkButton to="/about" variant="soft" className="mt-8">
            {t('home.intro.cta')}
          </LinkButton>
        </Reveal>
      </Container>
    </section>
  );
}
