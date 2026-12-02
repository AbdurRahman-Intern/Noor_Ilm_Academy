import type { Direction, Lang } from '@/types';

export interface LanguageOption {
  code: Lang;
  /** Name written in the language itself (never translated) */
  nativeName: string;
  dir: Direction;
}

export const LANGUAGES: readonly LanguageOption[] = [
  { code: 'en', nativeName: 'English', dir: 'ltr' },
  { code: 'fa', nativeName: 'دری', dir: 'rtl' },
  { code: 'ps', nativeName: 'پښتو', dir: 'rtl' },
  { code: 'ar', nativeName: 'العربية', dir: 'rtl' },
  { code: 'ur', nativeName: 'اردو', dir: 'rtl' },
];

export const DEFAULT_LANGUAGE: Lang = 'en';

export function isLang(value: unknown): value is Lang {
  return typeof value === 'string' && LANGUAGES.some((l) => l.code === value);
}

export function getLanguageName(code: string): string {
  return LANGUAGES.find((l) => l.code === code)?.nativeName ?? code;
}

/** Open Graph locale codes */
export const OG_LOCALES: Record<Lang, string> = {
  en: 'en_US',
  fa: 'fa_AF',
  ps: 'ps_AF',
  ar: 'ar_AR',
  ur: 'ur_PK',
};
