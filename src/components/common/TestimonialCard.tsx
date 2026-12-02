import { Quote } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Badge } from '@/components/ui/Badge';
import type { Testimonial } from '@/types';

export function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  const { t } = useTranslation();
  const key = `testimonials.items.${testimonial.id}`;

  return (
    <figure className="flex h-full flex-col rounded-3xl border border-line bg-white p-6 shadow-card">
      <Quote aria-hidden="true" className="size-7 text-primary/30 rtl:-scale-x-100" />
      <blockquote className="mt-3 flex-1 text-ink">{t(`${key}.text`)}</blockquote>
      <figcaption className="mt-5 border-t border-line pt-4">
        <p className="font-semibold text-ink-strong">{t(`${key}.author`)}</p>
        <p className="text-sm text-muted">{t(`${key}.role`)}</p>
        {testimonial.isDemo && (
          <Badge tone="amber" className="mt-3">
            {t('common.sampleTestimonial')}
          </Badge>
        )}
      </figcaption>
    </figure>
  );
}
