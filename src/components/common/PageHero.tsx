import type { ReactNode } from 'react';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { IslamicPattern } from './IslamicPattern';

/** Title band at the top of inner pages (renders the page's single <h1>). */
export function PageHero({
  eyebrow,
  title,
  subtitle,
  children,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden border-b border-line bg-paper">
      <IslamicPattern className="text-primary opacity-[0.05]" />
      <Container className="relative py-14 sm:py-20">
        <SectionHeading as="h1" eyebrow={eyebrow} title={title} subtitle={subtitle} />
        {children}
      </Container>
    </section>
  );
}
