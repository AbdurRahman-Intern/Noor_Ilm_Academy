import type { ReactNode } from 'react';
import { MotionConfig } from 'framer-motion';

/**
 * Global providers. react-i18next is initialised in main.tsx (src/i18n).
 * MotionConfig makes every Framer Motion animation respect the user's
 * "reduce motion" operating-system setting.
 */
export function AppProviders({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
