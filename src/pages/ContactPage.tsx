import { Mail, MessageCircle, Phone, TriangleAlert, type LucideIcon } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useSearchParams } from 'react-router-dom';
import { PageHero } from '@/components/common/PageHero';
import { ContactForm } from '@/components/forms/ContactForm';
import { Container } from '@/components/ui/Container';
import { academy } from '@/config/academy';
import { contact } from '@/config/contact';
import { useSeo } from '@/hooks/useSeo';
import { useWhatsAppUrl } from '@/hooks/useWhatsApp';
import { courses } from '@/data/courses';

interface ContactCardProps {
  icon: LucideIcon;
  tint: string;
  title: string;
  text: string;
  href: string;
  value: string;
  external?: boolean;
}

function ContactCard({ icon: Icon, tint, title, text, href, value, external }: ContactCardProps) {
  return (
    <a
      href={href}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      className="group flex items-start gap-4 rounded-3xl border border-line bg-white p-5 shadow-card transition duration-300 hover:-translate-y-0.5 hover:shadow-lift"
    >
      <span className={`flex size-12 shrink-0 items-center justify-center rounded-2xl text-primary ${tint}`}>
        <Icon aria-hidden="true" className="size-6" />
      </span>
      <span className="min-w-0">
        <span className="block font-semibold text-ink-strong">{title}</span>
        <span className="block text-sm text-muted">{text}</span>
        <bdi dir="ltr" className="mt-1 block break-all text-sm font-medium text-primary group-hover:underline">
          {value}
        </bdi>
      </span>
    </a>
  );
}

export default function ContactPage() {
  const { t } = useTranslation();
  useSeo(t('seo.contact.title'), t('seo.contact.description'));
  const getWhatsAppUrl = useWhatsAppUrl();
  const [params] = useSearchParams();

  // /contact?course=<id> pre-selects the course (ignored if the id is unknown)
  const requested = params.get('course') ?? undefined;
  const initialCourse = courses.some((c) => c.id === requested) ? requested : undefined;

  return (
    <>
      <PageHero title={t('contact.title')} subtitle={t('contact.subtitle')} />

      <section className="bg-white py-12 sm:py-16">
        <Container className="grid gap-10 lg:grid-cols-[22rem_1fr] lg:gap-14">
          <div className="space-y-4">
            {/* Developer-only reminder; never shown in production builds */}
            {import.meta.env.DEV && contact.isPlaceholder && (
              <p className="flex items-start gap-2 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900" dir="ltr">
                <TriangleAlert aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
                Developer notice: contact details are placeholders. Edit src/config/contact.ts.
              </p>
            )}

            <ContactCard
              icon={MessageCircle}
              tint="bg-mint"
              title={t('contact.whatsappTitle')}
              text={t('contact.whatsappText')}
              href={getWhatsAppUrl('general')}
              value={contact.whatsappDisplay}
              external
            />
            <ContactCard
              icon={Mail}
              tint="bg-mist"
              title={t('contact.emailTitle')}
              text={t('contact.emailText')}
              href={`mailto:${contact.email}`}
              value={contact.email}
            />
            <ContactCard
              icon={Phone}
              tint="bg-blush"
              title={t('contact.phoneTitle')}
              text={t('contact.phoneText')}
              href={`tel:${contact.phone.replace(/[^\d+]/g, '')}`}
              value={contact.phone}
            />

            {academy.socialLinks.length > 0 && (
              <div className="rounded-3xl border border-line bg-paper p-5">
                <h2 className="text-base">{t('contact.socialTitle')}</h2>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {academy.socialLinks.map((s) => (
                    <li key={s.href}>
                      <a
                        href={s.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-10 items-center rounded-full border border-line bg-white px-4 text-sm font-medium text-primary hover:bg-primary-50"
                      >
                        {s.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <div className="rounded-3xl border border-line bg-paper p-6 sm:p-8">
            <h2 className="text-2xl">{t('contact.formTitle')}</h2>
            <p className="mb-6 mt-2 text-sm text-muted">{t('contact.formIntro')}</p>
            <ContactForm initialCourse={initialCourse} />
          </div>
        </Container>
      </section>
    </>
  );
}
