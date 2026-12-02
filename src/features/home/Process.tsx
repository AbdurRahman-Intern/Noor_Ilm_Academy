import { BookOpen, CalendarCheck, MessageCircle, Video, type LucideIcon } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Container } from '@/components/ui/Container';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHeading } from '@/components/ui/SectionHeading';

const STEPS: Array<{ key: string; icon: LucideIcon }> = [
  { key: 'explore', icon: BookOpen },
  { key: 'contact', icon: MessageCircle },
  { key: 'schedule', icon: CalendarCheck },
  { key: 'zoom', icon: Video },
];

export function Process() {
  const { t } = useTranslation();

  return (
    <section className="bg-paper py-16 sm:py-24">
      <Container>
        <SectionHeading
          eyebrow={t('home.process.eyebrow')}
          title={t('home.process.title')}
          subtitle={t('home.process.subtitle')}
        />

        <ol className="relative mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {/* dashed connector behind the step circles (desktop only) */}
          <span
            aria-hidden="true"
            className="absolute inset-x-[12%] top-8 hidden border-t-2 border-dashed border-primary/20 lg:block"
          />
          {STEPS.map(({ key, icon: Icon }, i) => (
            <li key={key} className="relative text-center">
              <Reveal delay={i * 0.08}>
                <div className="relative mx-auto flex size-16 items-center justify-center rounded-full border-4 border-paper bg-primary text-white shadow-card">
                  <Icon aria-hidden="true" className="size-7" />
                </div>
                <p className="mt-4 text-sm font-semibold text-primary">{t('home.process.stepLabel', { number: i + 1 })}</p>
                <h3 className="mt-1 text-lg">{t(`home.process.steps.${key}.title`)}</h3>
                <p className="mx-auto mt-2 max-w-[16rem] text-sm text-ink">{t(`home.process.steps.${key}.text`)}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
