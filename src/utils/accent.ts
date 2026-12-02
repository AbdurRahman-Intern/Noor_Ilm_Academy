import type { Category } from '@/types';

/**
 * Subtle colour per subject category. Full class names are written out
 * so Tailwind can detect them at build time.
 */
export interface Accent {
  surface: string; // card / header background
  border: string;
  text: string;
}

export const categoryAccent: Record<Category, Accent> = {
  quran: { surface: 'bg-mint', border: 'border-sage', text: 'text-primary' },
  arabic: { surface: 'bg-mist', border: 'border-mist-deep', text: 'text-primary' },
  arabicGrammar: { surface: 'bg-blush', border: 'border-blush-deep', text: 'text-primary' },
  islamicStudies: { surface: 'bg-sage/50', border: 'border-sage', text: 'text-primary' },
};

export const CATEGORIES: Category[] = ['quran', 'arabic', 'arabicGrammar', 'islamicStudies'];
export const LEVELS = ['beginner', 'intermediate', 'advanced'] as const;

/** Number of objectives / topics every course has in the locale files. */
export const OBJECTIVE_KEYS = ['o1', 'o2', 'o3'] as const;
export const TOPIC_KEYS = ['t1', 't2', 't3', 't4'] as const;
