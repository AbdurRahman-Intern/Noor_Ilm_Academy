import { CalendarClock, Globe, GraduationCap, Languages, Library, ListChecks, type LucideIcon } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Container } from '@/components/ui/Container';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHeading } from '@/components/ui/SectionHeading';

// Only claims the academy can support: no numbers, rankings or credentials.
const ITEMS: Array<{ key: string; icon: LucideIcon; tint: string }> = [
  { key: 'structured', icon: ListChecks, tint: 'bg-mint' },
  { key: 'online', icon: Globe, tint: 'bg-mist' },
  { key: 'teachers', icon: GraduationCap, tint: 'bg-blush' },
  { key: 'flexible', icon: CalendarClock, tint: 'bg-sage/60' },
  { key: 'languages', icon: Languages, tint: 'bg-mist' },
  { key: 'oneplace', icon: Library, tint: 'bg-mint' },
];

export function WhyUs() {
  const { t } = useTranslation();

  return (
    <section className="bg-white py-16 sm:py-24">
      <Container>
        <SectionHeading
          eyebrow={t('home.why.eyebrow')}
          title={t('home.why.title')}
          subtitle={t('home.why.subtitle')}
        />
        <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {ITEMS.map(({ key, icon: Icon, tint }, i) => (
            <li key={key}>
              <Reveal className="h-full" delay={(i % 3) * 0.06}>
                <div className="h-full rounded-3xl border border-line bg-white p-6 shadow-card">
                  <div className={`flex size-12 items-center justify-center rounded-2xl text-primary ${tint}`}>
                    <Icon aria-hidden="true" className="size-6" />
                  </div>
                  <h3 className="mt-4 text-lg">{t(`home.why.items.${key}.title`)}</h3>
                  <p className="mt-2 text-sm text-ink">{t(`home.why.items.${key}.text`)}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
