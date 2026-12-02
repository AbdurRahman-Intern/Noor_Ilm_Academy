import type { ReactNode } from 'react';
import { motion } from 'framer-motion';

/**
 * Gentle fade-and-rise when content scrolls into view.
 * Direction-neutral (vertical only) so it behaves the same in RTL.
 * Reduced-motion users get no movement (MotionConfig in AppProviders).
 */
export function Reveal({ children, className, delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.5, delay, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  );
}
