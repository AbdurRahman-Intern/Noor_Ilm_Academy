import type { Course } from '@/types';

/**
 * Course catalogue (structure only).
 * All titles and descriptions live in the locale files: courses.items.<id>.*
 *
 * To add a course:
 *   1. add an entry below,
 *   2. add `courses.items.<id>` to each translation.json under src/locales
 *      (title, short, description, objectives o1-o3, topics t1-t4, prerequisites).
 * Run `npm run check:i18n` to confirm all five languages stay in sync.
 */
export const courses: Course[] = [
  {
    id: 'quranTajweed',
    slug: 'quran-tajweed',
    category: 'quran',
    levels: ['beginner', 'intermediate', 'advanced'],
    icon: 'BookOpen',
  },
  {
    id: 'hifz',
    slug: 'quran-memorization',
    category: 'quran',
    levels: ['beginner', 'intermediate'],
    icon: 'BookMarked',
  },
  {
    id: 'arabic',
    slug: 'arabic-language',
    category: 'arabic',
    levels: ['beginner', 'intermediate', 'advanced'],
    icon: 'Languages',
  },
  {
    id: 'sarf',
    slug: 'sarf',
    category: 'arabicGrammar',
    levels: ['beginner', 'intermediate', 'advanced'],
    icon: 'Puzzle',
  },
  {
    id: 'nahw',
    slug: 'nahw',
    category: 'arabicGrammar',
    levels: ['beginner', 'intermediate', 'advanced'],
    icon: 'ListTree',
  },
  {
    id: 'fiqh',
    slug: 'fiqh',
    category: 'islamicStudies',
    levels: ['beginner', 'intermediate'],
    icon: 'Scale',
  },
  {
    id: 'hadith',
    slug: 'hadith',
    category: 'islamicStudies',
    levels: ['intermediate', 'advanced'],
    icon: 'ScrollText',
  },
  {
    id: 'aqeedah',
    slug: 'aqeedah',
    category: 'islamicStudies',
    levels: ['beginner', 'intermediate'],
    icon: 'Lightbulb',
  },
  {
    id: 'seerah',
    slug: 'seerah',
    category: 'islamicStudies',
    levels: ['beginner'],
    icon: 'Landmark',
  },
];
