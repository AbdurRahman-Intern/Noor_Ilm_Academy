import type { ReactNode } from 'react';
import { Ornament } from '@/components/common/Ornament';
import { cn } from '@/utils/cn';

interface Props {
  eyebrow?: string;
  title: ReactNode;
  subtitle?: ReactNode;
  align?: 'center' | 'start';
  /** Use "h1" for the main title of a page; sections use "h2". */
  as?: 'h1' | 'h2';
  className?: string;
}

export function SectionHeading({ eyebrow, title, subtitle, align = 'center', as: Tag = 'h2', className }: Props) {
  const centered = align === 'center';
  return (
    <div className={cn('max-w-2xl', centered && 'mx-auto text-center', className)}>
      {eyebrow && (
        <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-primary/80">{eyebrow}</p>
      )}
      <Tag className="text-3xl sm:text-4xl">{title}</Tag>
      <Ornament className={cn('mt-4', centered && 'mx-auto')} />
      {subtitle && <p className="mt-4 text-base text-muted sm:text-lg">{subtitle}</p>}
    </div>
  );
}
