import { useTranslation } from 'react-i18next';
import { FinalCta } from '@/components/common/FinalCta';
import { CoursesSection } from '@/features/home/CoursesSection';
import { Faq } from '@/features/home/Faq';
import { Hero } from '@/features/home/Hero';
import { Intro } from '@/features/home/Intro';
import { LearningMethod } from '@/features/home/LearningMethod';
import { Process } from '@/features/home/Process';
import { TeachersSection } from '@/features/home/TeachersSection';
import { Testimonials } from '@/features/home/Testimonials';
import { WhyUs } from '@/features/home/WhyUs';
import { useSeo } from '@/hooks/useSeo';

export default function HomePage() {
  const { t } = useTranslation();
  useSeo(t('seo.home.title'), t('seo.home.description'));

  return (
    <>
      <Hero />
      <Intro />
      <CoursesSection />
      <WhyUs />
      <Process />
      <TeachersSection />
      <LearningMethod />
      <Testimonials />
      <Faq />
      <FinalCta />
    </>
  );
}
