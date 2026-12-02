import { Check, Video } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { IslamicPattern } from '@/components/common/IslamicPattern';
import { WhatsAppButton } from '@/components/common/WhatsAppButton';
import { LinkButton } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHeading } from '@/components/ui/SectionHeading';

const POINTS = ['zoom', 'links', 'whatsapp', 'schedule', 'materials'] as const;
const FLOW = ['explore', 'inquire', 'communicate', 'schedule', 'link', 'attend'] as const;

/**
 * Explains the Zoom-based learning process. This is information only:
 * the academy uses Zoom, there is no built-in video platform.
 */
export function LearningMethod() {
  const { t } = useTranslation();

  return (
    <section id="method" className="relative overflow-hidden bg-mist/60 py-16 sm:py-24">
      <IslamicPattern className="text-primary opacity-[0.04]" />
      <Container className="relative grid gap-12 lg:grid-cols-2 lg:gap-16">
        <Reveal>
          <SectionHeading align="start" eyebrow={t('home.method.eyebrow')} title={t('home.method.title')} />
          <p className="mt-6 text-ink">{t('home.method.text')}</p>
          <ul className="mt-6 space-y-3">
            {POINTS.map((key) => (
              <li key={key} className="flex items-start gap-3">
                <span className="mt-1 flex size-6 shrink-0 items-center justify-center rounded-full bg-white text-primary shadow-sm">
                  <Check aria-hidden="true" className="size-4" />
                </span>
                <span className="text-ink-strong">{t(`home.method.points.${key}`)}</span>
              </li>
            ))}
          </ul>
          <p className="mt-6 inline-flex items-center gap-2 rounded-2xl bg-white px-4 py-3 text-sm text-ink shadow-sm">
            <Video aria-hidden="true" className="size-4 shrink-0 text-primary" />
            {t('home.method.zoomNote')}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <WhatsAppButton size="lg" />
            <LinkButton to="/contact" variant="secondary" size="lg">
              {t('common.contactUs')}
            </LinkButton>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="rounded-3xl border border-line bg-white p-6 shadow-card sm:p-8">
            <h3 className="text-xl">{t('home.method.flowTitle')}</h3>
            <ol className="mt-6">
              {FLOW.map((key, i) => (
                <li key={key} className="relative flex gap-4 pb-6 last:pb-0">
                  {/* vertical connector (logical start side, so it mirrors in RTL) */}
                  {i < FLOW.length - 1 && (
                    <span aria-hidden="true" className="absolute start-[1.1rem] top-10 bottom-0 w-px bg-primary/20" />
                  )}
                  <span className="relative flex size-9 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-semibold text-white">
                    {i + 1}
                  </span>
                  <p className="pt-1 text-ink-strong">{t(`home.method.flow.${key}`)}</p>
                </li>
              ))}
            </ol>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
