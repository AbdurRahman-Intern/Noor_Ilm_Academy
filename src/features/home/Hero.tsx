import { CalendarClock, Languages, Video } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { HeroIllustration } from '@/components/common/HeroIllustration';
import { IslamicPattern } from '@/components/common/IslamicPattern';
import { WhatsAppButton } from '@/components/common/WhatsAppButton';
import { LinkButton } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';

export function Hero() {
  const { t } = useTranslation();

  const points = [
    { icon: Video, text: t('home.hero.point1') },
    { icon: CalendarClock, text: t('home.hero.point2') },
    { icon: Languages, text: t('home.hero.point3') },
  ];

  return (
    <section className="relative overflow-hidden bg-paper">
      <IslamicPattern className="text-primary opacity-[0.05]" />
      {/* soft colour fields (flat, no heavy gradients) */}
      <div aria-hidden="true" className="absolute -top-24 end-[-8rem] size-[28rem] rounded-full bg-mint/70" />
      <div aria-hidden="true" className="absolute -bottom-32 start-[-8rem] size-[24rem] rounded-full bg-mist/70" />

      <Container className="relative grid items-center gap-10 py-14 sm:py-20 lg:grid-cols-2 lg:gap-14 lg:py-24">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full border border-primary/15 bg-white px-4 py-1.5 text-sm font-medium text-primary">
            <span className="font-ui" lang="ar" dir="rtl" style={{ fontFamily: "'Amiri', serif" }}>
              السلام عليكم
            </span>
            <span aria-hidden="true" className="h-4 w-px bg-primary/20" />
            {t('home.hero.eyebrow')}
          </p>

          <h1 className="mt-5 text-4xl sm:text-5xl lg:text-[3.25rem]">{t('home.hero.title')}</h1>
          <p className="mt-5 max-w-xl text-lg text-ink">{t('home.hero.description')}</p>

          <div className="mt-8 flex flex-wrap gap-3">
            <LinkButton to="/courses" size="lg">
              {t('home.hero.primary')}
            </LinkButton>
            <LinkButton to="/contact" size="lg" variant="secondary">
              {t('home.hero.secondary')}
            </LinkButton>
            <WhatsAppButton size="lg" variant="whatsapp">
              {t('home.hero.whatsapp')}
            </WhatsAppButton>
          </div>

          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm text-ink">
            {points.map(({ icon: Icon, text }) => (
              <li key={text} className="inline-flex items-center gap-2">
                <Icon aria-hidden="true" className="size-4 text-primary" />
                {text}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative mx-auto w-full max-w-md lg:max-w-none">
          <div className="rounded-[2rem] border border-sage bg-white/70 p-4 shadow-card sm:p-6">
            <HeroIllustration label={t('home.hero.imageAlt')} />
          </div>
          <div className="absolute -bottom-4 start-2 inline-flex items-center gap-2 rounded-full border border-line bg-white px-4 py-2 text-sm font-medium text-ink-strong shadow-card sm:start-6">
            <Video aria-hidden="true" className="size-4 text-primary" />
            {t('home.hero.chipZoom')}
          </div>
        </div>
      </Container>
    </section>
  );
}
