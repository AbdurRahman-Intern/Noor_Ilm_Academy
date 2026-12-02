import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useLocation } from 'react-router-dom';
import { academy } from '@/config/academy';
import { OG_LOCALES } from '@/i18n/languages';
import type { Lang } from '@/types';

function setMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function setCanonical(href: string) {
  let el = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!el) {
    el = document.createElement('link');
    el.rel = 'canonical';
    document.head.appendChild(el);
  }
  el.href = href;
}

/** Sets the page title, description and Open Graph tags (translated). */
export function useSeo(title: string, description: string) {
  const { t, i18n } = useTranslation();
  const { pathname } = useLocation();
  const siteName = t('brand.name');

  useEffect(() => {
    const fullTitle = `${title} | ${siteName}`;
    const url = `${window.location.origin}${pathname}`;
    document.title = fullTitle;
    setMeta('name', 'description', description);
    setMeta('property', 'og:title', fullTitle);
    setMeta('property', 'og:description', description);
    setMeta('property', 'og:type', 'website');
    setMeta('property', 'og:site_name', siteName);
    setMeta('property', 'og:url', url);
    setMeta('property', 'og:locale', OG_LOCALES[i18n.language as Lang] ?? 'en_US');
    if (academy.ogImage) setMeta('property', 'og:image', academy.ogImage);
    setCanonical(url);
  }, [title, description, siteName, pathname, i18n.language]);
}
