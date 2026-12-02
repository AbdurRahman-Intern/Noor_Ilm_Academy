import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import en from '@/locales/en/translation.json';
import type { Lang } from '@/types';
import { storage, STORAGE_KEYS } from '@/utils/storage';
import { applyDocumentLanguage } from '@/utils/direction';
import { DEFAULT_LANGUAGE, isLang } from './languages';

/**
 * English is bundled (it is the fallback). The other languages are loaded on demand
 * so a visitor only downloads the language they use.
 */
const loaders: Record<Exclude<Lang, 'en'>, () => Promise<{ default: Record<string, unknown> }>> = {
  fa: () => import('@/locales/fa/translation.json'),
  ps: () => import('@/locales/ps/translation.json'),
  ar: () => import('@/locales/ar/translation.json'),
  ur: () => import('@/locales/ur/translation.json'),
};

async function ensureLoaded(lang: Lang): Promise<void> {
  if (lang === 'en' || i18n.hasResourceBundle(lang, 'translation')) return;
  const mod = await loaders[lang]();
  i18n.addResourceBundle(lang, 'translation', mod.default, true, true);
}

/** First supported language from the browser settings, if any. */
function detectBrowserLanguage(): Lang | null {
  if (typeof navigator === 'undefined') return null;
  for (const tag of navigator.languages ?? [navigator.language]) {
    const base = tag.toLowerCase().split('-')[0];
    if (isLang(base)) return base;
  }
  return null;
}

/** Saved choice first, then the browser language, then English. */
function getInitialLanguage(): Lang {
  const saved = storage.get<string>(STORAGE_KEYS.language, '');
  if (isLang(saved)) return saved;
  return detectBrowserLanguage() ?? DEFAULT_LANGUAGE;
}

/** Change language, persist the choice and update <html lang/dir>. */
export async function setLanguage(lang: Lang): Promise<void> {
  await ensureLoaded(lang);
  await i18n.changeLanguage(lang);
  storage.set(STORAGE_KEYS.language, lang);
}

export async function initI18n(): Promise<void> {
  i18n.on('languageChanged', (lng) => applyDocumentLanguage(lng));

  await i18n.use(initReactI18next).init({
    resources: { en: { translation: en } },
    lng: DEFAULT_LANGUAGE,
    fallbackLng: DEFAULT_LANGUAGE,
    interpolation: { escapeValue: false }, // React already escapes
    returnNull: false,
  });

  const initial = getInitialLanguage();
  await ensureLoaded(initial);
  await i18n.changeLanguage(initial);
  applyDocumentLanguage(initial);
}

export default i18n;
