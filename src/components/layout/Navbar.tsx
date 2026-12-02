import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { LanguageSelector } from '@/components/common/LanguageSelector';
import { Logo } from '@/components/common/Logo';
import { Container } from '@/components/ui/Container';
import { LinkButton } from '@/components/ui/Button';
import { cn } from '@/utils/cn';

interface NavItem {
  key: 'home' | 'about' | 'courses' | 'teachers' | 'method' | 'contact';
  to: string;
}

const NAV_ITEMS: NavItem[] = [
  { key: 'home', to: '/' },
  { key: 'about', to: '/about' },
  { key: 'courses', to: '/courses' },
  { key: 'teachers', to: '/teachers' },
  { key: 'method', to: '/#method' },
  { key: 'contact', to: '/contact' },
];

export function Navbar() {
  const { t } = useTranslation();
  const { pathname, hash } = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  // Sticky bar gains a soft shadow once the page is scrolled
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close the mobile menu on navigation and on Escape
  useEffect(() => setMenuOpen(false), [pathname, hash]);
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setMenuOpen(false);
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  const isActive = (item: NavItem) => {
    if (item.key === 'method') return pathname === '/' && hash === '#method';
    if (item.key === 'home') return pathname === '/' && hash !== '#method';
    return pathname === item.to || pathname.startsWith(`${item.to}/`);
  };

  const linkClass = (active: boolean) =>
    cn(
      'rounded-full px-3.5 py-2 text-sm font-medium transition-colors',
      active ? 'bg-mint text-primary' : 'text-ink hover:bg-primary-50 hover:text-primary',
    );

  return (
    <header
      className={cn(
        'sticky top-0 z-50 border-b bg-white/95 backdrop-blur transition-shadow',
        scrolled ? 'border-line shadow-sm' : 'border-transparent',
      )}
    >
      <Container className="flex h-16 items-center justify-between gap-2 sm:h-[4.5rem] sm:gap-3">
        <Logo />

        <nav aria-label={t('nav.main')} className="hidden items-center gap-1 lg:flex">
          {NAV_ITEMS.map((item) => (
            <Link key={item.key} to={item.to} aria-current={isActive(item) ? 'page' : undefined} className={linkClass(isActive(item))}>
              {t(`nav.${item.key}`)}
            </Link>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <LanguageSelector />
          {/* Wrapper hides it on phones (the mobile menu has its own Enroll button) */}
          <div className="hidden sm:block">
            <LinkButton to="/contact">{t('nav.enroll')}</LinkButton>
          </div>
          <button
            type="button"
            className="inline-flex size-11 items-center justify-center rounded-full border border-line text-ink-strong transition-colors hover:bg-primary-50 lg:hidden"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? t('nav.closeMenu') : t('nav.openMenu')}
            onClick={() => setMenuOpen((v) => !v)}
          >
            {menuOpen ? <X aria-hidden="true" className="size-5" /> : <Menu aria-hidden="true" className="size-5" />}
          </button>
        </div>
      </Container>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            // Overlay (absolute) so opening it never pushes page content down or shifts scroll targets
            className="absolute inset-x-0 top-full max-h-[calc(100vh-4rem)] overflow-y-auto border-y border-line bg-white shadow-lift lg:hidden"
          >
            <Container className="py-4">
              <nav aria-label={t('nav.main')} className="flex flex-col gap-1">
                {NAV_ITEMS.map((item) => (
                  <Link
                    key={item.key}
                    to={item.to}
                    aria-current={isActive(item) ? 'page' : undefined}
                    className={cn(linkClass(isActive(item)), 'flex min-h-12 items-center text-base')}
                  >
                    {t(`nav.${item.key}`)}
                  </Link>
                ))}
              </nav>
              <LinkButton to="/contact" size="lg" className="mt-4 w-full">
                {t('nav.enroll')}
              </LinkButton>
            </Container>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
