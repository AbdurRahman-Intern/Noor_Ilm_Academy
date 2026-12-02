/** Supported interface languages. `fa` is Dari. */
export type Lang = 'en' | 'fa' | 'ps' | 'ar' | 'ur';

export type Direction = 'ltr' | 'rtl';

export type Level = 'beginner' | 'intermediate' | 'advanced';

/** Drives the colour accent of a course. */
export type Category = 'quran' | 'arabic' | 'arabicGrammar' | 'islamicStudies';

/** Keys of the icon map in components/common/CourseIcon.tsx */
export type IconName =
  | 'BookOpen'
  | 'BookMarked'
  | 'Languages'
  | 'Puzzle'
  | 'ListTree'
  | 'Scale'
  | 'ScrollText'
  | 'Lightbulb'
  | 'Landmark';

/**
 * A course is language-neutral structure. All text lives in the locale files under
 * `courses.items.<id>.*`, so adding a course = one entry here + five translations.
 */
export interface Course {
  id: string;
  slug: string;
  category: Category;
  levels: Level[];
  icon: IconName;
}

export interface Teacher {
  id: string;
  slug: string;
  /** Course ids this teacher teaches */
  subjects: string[];
  languages: Lang[];
  /** Only set when the academy has provided real information */
  experienceYears?: number;
  /** Optional photo URL; a neutral avatar is shown when absent */
  photo?: string;
  /** True while the profile is sample content. Shows a "Sample profile" badge. */
  isDemo: boolean;
}

export interface Testimonial {
  id: string;
  isDemo: boolean;
}

export interface SocialLink {
  label: string;
  href: string;
}
