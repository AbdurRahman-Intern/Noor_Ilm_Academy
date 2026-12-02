import { useTranslation } from 'react-i18next';
import { Accordion } from '@/components/ui/Accordion';
import { Container } from '@/components/ui/Container';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHeading } from '@/components/ui/SectionHeading';

const FAQ_IDS = ['enroll', 'online', 'subjects', 'beginners', 'languages', 'teacher', 'schedule', 'arabic'] as const;

export function Faq() {
  const { t } = useTranslation();
  const items = FAQ_IDS.map((id) => ({
    id,
    question: t(`faq.items.${id}.q`),
    answer: t(`faq.items.${id}.a`),
  }));

  return (
    <section className="bg-white py-16 sm:py-24">
      <Container className="max-w-3xl">
        <SectionHeading eyebrow={t('faq.eyebrow')} title={t('faq.title')} subtitle={t('faq.subtitle')} />
        <Reveal className="mt-12">
          <Accordion items={items} defaultOpenId="enroll" />
        </Reveal>
      </Container>
    </section>
  );
}
