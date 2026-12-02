import { Info } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { TestimonialCard } from '@/components/common/TestimonialCard';
import { Container } from '@/components/ui/Container';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { testimonials } from '@/data/testimonials';

export function Testimonials() {
  const { t } = useTranslation();
  const hasDemo = testimonials.some((x) => x.isDemo);

  return (
    <section className="bg-paper py-16 sm:py-24">
      <Container>
        <SectionHeading
          eyebrow={t('home.testimonials.eyebrow')}
          title={t('home.testimonials.title')}
          subtitle={t('home.testimonials.subtitle')}
        />
        <ul className="mt-12 grid gap-6 md:grid-cols-3">
          {testimonials.map((item, i) => (
            <li key={item.id}>
              <Reveal className="h-full" delay={i * 0.06}>
                <TestimonialCard testimonial={item} />
              </Reveal>
            </li>
          ))}
        </ul>
        {hasDemo && (
          <p className="mx-auto mt-8 flex max-w-xl items-start justify-center gap-2 text-center text-sm text-muted">
            <Info aria-hidden="true" className="mt-1 size-4 shrink-0" />
            {t('home.testimonials.note')}
          </p>
        )}
      </Container>
    </section>
  );
}
