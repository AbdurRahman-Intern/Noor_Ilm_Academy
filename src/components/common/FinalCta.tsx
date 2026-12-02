import { useTranslation } from 'react-i18next';
import { LinkButton } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { Ornament } from './Ornament';
import { IslamicPattern } from './IslamicPattern';
import { WhatsAppButton } from './WhatsAppButton';

interface Props {
  /** Override the default copy (used on the About page) */
  title?: string;
  text?: string;
}

/** Closing call-to-action band, reused on Home and About. */
export function FinalCta({ title, text }: Props) {
  const { t } = useTranslation();

  return (
    <section className="bg-white py-16 sm:py-24">
      <Container>
        <div className="relative overflow-hidden rounded-[2rem] bg-primary px-6 py-14 text-center text-white sm:px-12 sm:py-20">
          <IslamicPattern className="text-white opacity-[0.07]" />
          <div className="relative mx-auto max-w-2xl">
            <h2 className="text-3xl text-white sm:text-4xl">{title ?? t('home.cta.title')}</h2>
            <Ornament className="mx-auto mt-4 !text-white/70" />
            <p className="mt-5 text-lg text-white/90">{text ?? t('home.cta.text')}</p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <LinkButton to="/courses" variant="light" size="lg">
                {t('common.exploreCourses')}
              </LinkButton>
              <WhatsAppButton size="lg" variant="whatsapp" className="!bg-whatsapp ring-2 ring-white/70 hover:!bg-whatsapp-700">
                {t('common.contactWhatsApp')}
              </WhatsAppButton>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
