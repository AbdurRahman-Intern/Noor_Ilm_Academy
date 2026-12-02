import { useTranslation } from 'react-i18next';
import type { Level } from '@/types';
import { Badge } from '@/components/ui/Badge';

export function LevelBadges({ levels }: { levels: Level[] }) {
  const { t } = useTranslation();
  return (
    <ul className="flex flex-wrap gap-1.5" aria-label={t('common.level')}>
      {levels.map((level) => (
        <li key={level}>
          <Badge>{t(`levels.${level}`)}</Badge>
        </li>
      ))}
    </ul>
  );
}
