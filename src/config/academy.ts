import type { SocialLink } from '@/types';

/**
 * Academy branding configuration.
 *
 * The academy NAME is translated per language: edit `brand.name` and
 * `brand.tagline` in src/locales/<lang>/translation.json.
 *
 * To use a real logo, put the file in /public (e.g. /logo.svg) and set `logoSrc`.
 * Until then a simple geometric star mark is shown.
 */
export const academy = {
  /** Used as a fallback only (e.g. before translations load). */
  defaultName: 'Nur Al-Ilm Academy',
  logoSrc: undefined as string | undefined,
  /** Optional absolute URL of a social-sharing image (1200x630 PNG/JPG). */
  ogImage: undefined as string | undefined,
  /** Add real accounts here. Empty = nothing is shown. */
  socialLinks: [] as SocialLink[],
  /** Courses shown as links in the footer. */
  footerCourseIds: ['quranTajweed', 'hifz', 'arabic', 'sarf', 'nahw'],
} as const;
