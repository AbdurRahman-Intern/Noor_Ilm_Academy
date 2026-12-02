import type { ReactNode } from 'react';
import { cn } from '@/utils/cn';

type Tone = 'white' | 'mint' | 'amber';

const tones: Record<Tone, string> = {
  white: 'bg-white/90 text-primary border-primary/15',
  mint: 'bg-mint text-primary border-sage',
  // Used for "sample content" labels so they are noticeable but calm
  amber: 'bg-amber-50 text-amber-900 border-amber-200',
};

export function Badge({ children, tone = 'white', className }: { children: ReactNode; tone?: Tone; className?: string }) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full border px-3 py-0.5 text-xs font-medium',
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}
