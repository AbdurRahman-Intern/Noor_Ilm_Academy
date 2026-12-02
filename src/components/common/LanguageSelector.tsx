import { useEffect, useRef, useState } from 'react';
import { Check, ChevronDown, Globe } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { LANGUAGES } from '@/i18n/languages';
import { setLanguage } from '@/i18n';
import type { Lang } from '@/types';
import { cn } from '@/utils/cn';

/**
 * Accessible language dropdown. Language names are always shown in their own
 * script and never translated. The menu is anchored with logical `end-0`, so it
 * opens on the correct side in both LTR and RTL.
 */
export function LanguageSelector({ placement = 'down', className }: { placement?: 'down' | 'up'; className?: string }) {
  const { t, i18n } = useTranslation();
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const current = LANGUAGES.find((l) => l.code === i18n.language) ?? LANGUAGES[0];

  useEffect(() => {
    if (!open) return;
    const onPointer = (e: Event) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onPointer);
    document.addEventListener('touchstart', onPointer);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onPointer);
      document.removeEventListener('touchstart', onPointer);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const choose = (code: Lang) => {
    setOpen(false);
    void setLanguage(code);
  };

  return (
    <div ref={rootRef} className={cn('relative', className)}>
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={`${t('nav.language')}: ${current.nativeName}`}
        onClick={() => setOpen((v) => !v)}
        className="inline-flex min-h-11 items-center gap-2 rounded-full border border-line bg-white px-3.5 text-sm font-medium text-ink-strong transition-colors hover:bg-primary-50"
      >
        <Globe aria-hidden="true" className="size-4 text-primary" />
        <span lang={current.code}>{current.nativeName}</span>
        <ChevronDown aria-hidden="true" className={cn('size-4 text-muted transition-transform', open && 'rotate-180')} />
      </button>

      {open && (
        <ul
          role="listbox"
          aria-label={t('nav.language')}
          className={cn(
            'absolute end-0 z-50 min-w-44 overflow-hidden rounded-2xl border border-line bg-white p-1.5 shadow-lift',
            placement === 'down' ? 'top-full mt-2' : 'bottom-full mb-2',
          )}
        >
          {LANGUAGES.map((lang) => {
            const selected = lang.code === current.code;
            return (
              <li key={lang.code}>
                <button
                  type="button"
                  role="option"
                  aria-selected={selected}
                  lang={lang.code}
                  dir={lang.dir}
                  onClick={() => choose(lang.code)}
                  className={cn(
                    'flex min-h-11 w-full items-center justify-between gap-3 rounded-xl px-3 text-sm transition-colors hover:bg-primary-50',
                    selected ? 'bg-mint font-semibold text-primary' : 'text-ink',
                  )}
                >
                  <span>{lang.nativeName}</span>
                  {selected && <Check aria-hidden="true" className="size-4" />}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
