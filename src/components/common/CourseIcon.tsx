import {
  BookMarked,
  BookOpen,
  Landmark,
  Languages,
  Lightbulb,
  ListTree,
  Puzzle,
  Scale,
  ScrollText,
  type LucideIcon,
} from 'lucide-react';
import type { IconName } from '@/types';

// Explicit map (instead of importing every icon) keeps the bundle small.
const icons: Record<IconName, LucideIcon> = {
  BookOpen,
  BookMarked,
  Languages,
  Puzzle,
  ListTree,
  Scale,
  ScrollText,
  Lightbulb,
  Landmark,
};

export function CourseIcon({ name, className = 'size-6' }: { name: IconName; className?: string }) {
  const Icon = icons[name];
  return <Icon aria-hidden="true" className={className} />;
}
