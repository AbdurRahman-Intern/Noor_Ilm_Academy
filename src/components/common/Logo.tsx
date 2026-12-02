import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { academy } from '@/config/academy';
import { StarMark } from './StarMark';

/** Academy logo + name. Swap the mark by setting `logoSrc` in config/academy.ts. */
export function Logo({ onClick }: { onClick?: () => void }) {
  const { t } = useTranslation();
  const name = t('brand.name');

  return (
    <Link to="/" onClick={onClick} className="flex min-w-0 items-center gap-2.5 sm:gap-3" aria-label={name}>
      {academy.logoSrc ? (
        <img src={academy.logoSrc} alt="" className="size-10 rounded-xl object-contain" />
      ) : (
        <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary text-white">
          <StarMark className="size-6" />
        </span>
      )}
      <span className="flex min-w-0 flex-col">
        <span className="truncate text-base font-semibold text-ink-strong sm:text-lg">{name}</span>
        <span className="hidden text-xs text-muted sm:block">{t('brand.tagline')}</span>
      </span>
    </Link>
  );
}
