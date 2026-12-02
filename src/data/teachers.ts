import type { Teacher } from '@/types';

/**
 * SAMPLE teachers. Names, subjects and languages are demo content and every card
 * shows a "Sample profile" badge while `isDemo` is true.
 *
 * To add a real teacher:
 *   1. add an entry below (set isDemo: false, add `photo` and `experienceYears` only if real),
 *   2. add `teachers.items.<id>` (name, role, bio) to every locale file.
 */
export const teachers: Teacher[] = [
  {
    id: 't1',
    slug: 'ustadh-abdullah',
    subjects: ['quranTajweed', 'hifz'],
    languages: ['ps', 'fa', 'ar'],
    isDemo: true,
  },
  {
    id: 't2',
    slug: 'ustadha-maryam',
    subjects: ['arabic', 'sarf', 'nahw'],
    languages: ['fa', 'ar', 'en'],
    isDemo: true,
  },
  {
    id: 't3',
    slug: 'ustadh-ibrahim',
    subjects: ['fiqh', 'aqeedah', 'hadith', 'seerah'],
    languages: ['ps', 'fa', 'ur'],
    isDemo: true,
  },
];
