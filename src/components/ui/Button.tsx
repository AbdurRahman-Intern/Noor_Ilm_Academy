import type { ComponentProps, ReactNode } from 'react';
import { Link, type To } from 'react-router-dom';
import { cn } from '@/utils/cn';

export type ButtonVariant = 'primary' | 'secondary' | 'soft' | 'whatsapp' | 'light' | 'ghost';
export type ButtonSize = 'md' | 'lg';

interface StyleProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
}

const base =
  'inline-flex items-center justify-center gap-2 rounded-full font-semibold text-center transition-colors duration-200 select-none disabled:cursor-not-allowed disabled:opacity-60';

const variants: Record<ButtonVariant, string> = {
  primary: 'bg-primary text-white hover:bg-primary-700 shadow-sm',
  secondary: 'bg-white text-primary border border-primary/25 hover:bg-primary-50',
  soft: 'bg-mint text-primary hover:bg-sage',
  whatsapp: 'bg-whatsapp text-white hover:bg-whatsapp-700 shadow-sm',
  light: 'bg-white text-primary hover:bg-mint shadow-sm',
  ghost: 'text-primary hover:bg-primary-50',
};

// min-h-11 / min-h-12 keep touch targets at 44px or more
const sizes: Record<ButtonSize, string> = {
  md: 'min-h-11 px-5 py-2 text-sm',
  lg: 'min-h-12 px-7 py-3 text-base',
};

export function buttonClasses({ variant = 'primary', size = 'md', className }: StyleProps): string {
  return cn(base, variants[variant], sizes[size], className);
}

/** A real <button>. Use LinkButton for navigation. */
export function Button({
  variant,
  size,
  className,
  type = 'button',
  ...rest
}: StyleProps & ComponentProps<'button'>) {
  return <button type={type} className={buttonClasses({ variant, size, className })} {...rest} />;
}

interface LinkButtonProps extends StyleProps {
  /** Internal route (React Router) */
  to?: To;
  /** External URL (plain anchor) */
  href?: string;
  /** Opens in a new tab with safe rel attributes */
  external?: boolean;
  children: ReactNode;
  'aria-label'?: string;
}

/** A link that looks like a button. Internal when `to` is set, otherwise an anchor. */
export function LinkButton({ to, href, external, variant, size, className, children, ...rest }: LinkButtonProps) {
  const classes = buttonClasses({ variant, size, className });
  if (to !== undefined) {
    return (
      <Link to={to} className={classes} {...rest}>
        {children}
      </Link>
    );
  }
  return (
    <a
      href={href}
      className={classes}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      {...rest}
    >
      {children}
    </a>
  );
}
