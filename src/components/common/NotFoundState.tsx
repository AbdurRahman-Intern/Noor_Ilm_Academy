import type { ReactNode } from 'react';
import { Container } from '@/components/ui/Container';

/** Friendly "not found" panel used for 404 and for unknown course / teacher slugs. */
export function NotFoundState({ title, text, children }: { title: string; text: string; children?: ReactNode }) {
  return (
    <section className="bg-white py-24">
      <Container className="max-w-xl text-center">
        <p aria-hidden="true" className="text-6xl font-semibold text-primary/20" dir="ltr">
          404
        </p>
        <h1 className="mt-4 text-3xl">{title}</h1>
        <p className="mt-3 text-ink">{text}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">{children}</div>
      </Container>
    </section>
  );
}
