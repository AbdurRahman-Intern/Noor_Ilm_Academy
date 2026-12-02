import { Suspense } from 'react';
import { useTranslation } from 'react-i18next';
import { Outlet, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { WhatsAppFloat } from '@/components/common/WhatsAppFloat';
import { Footer } from '@/components/layout/Footer';
import { Navbar } from '@/components/layout/Navbar';
import { PageLoader } from '@/components/layout/PageLoader';
import { ScrollToTop } from '@/components/layout/ScrollToTop';

/** Shared shell: skip link, sticky navbar, page content, footer, floating WhatsApp button. */
export function MainLayout() {
  const { t } = useTranslation();
  const { pathname } = useLocation();

  return (
    <div className="flex min-h-screen flex-col">
      <a
        href="#main-content"
        className="sr-only z-[60] rounded-full bg-primary px-5 py-3 text-white focus:not-sr-only focus:fixed focus:start-4 focus:top-4"
      >
        {t('common.skipToContent')}
      </a>
      <ScrollToTop />
      <Navbar />
      <main id="main-content" className="flex-1">
        {/* Keyed by path so each page fades in gently; vertical only, so identical in RTL */}
        <motion.div key={pathname} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25 }}>
          <Suspense fallback={<PageLoader />}>
            <Outlet />
          </Suspense>
        </motion.div>
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
