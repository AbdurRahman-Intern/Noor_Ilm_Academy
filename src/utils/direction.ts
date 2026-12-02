import type { Direction, Lang } from '@/types';

/** Dari, Pashto, Arabic and Urdu are written right-to-left. */
const RTL_LANGUAGES: ReadonlySet<string> = new Set<Lang>(['fa', 'ps', 'ar', 'ur']);

export function getDirection(lang: string): Direction {
  return RTL_LANGUAGES.has(lang) ? 'rtl' : 'ltr';
}

/**
 * Updates <html lang> and <html dir>. Layout then mirrors automatically because
 * the whole UI uses CSS logical properties (ms-, me-, ps-, pe-, start-, end-).
 */
export function applyDocumentLanguage(lang: string): void {
  const html = document.documentElement;
  html.lang = lang;
  html.dir = getDirection(lang);
}
