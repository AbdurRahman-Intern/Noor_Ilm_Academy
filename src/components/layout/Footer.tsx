import { Mail, MessageCircle, Phone } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { LanguageSelector } from '@/components/common/LanguageSelector';
import { Logo } from '@/components/common/Logo';
import { Container } from '@/components/ui/Container';
import { academy } from '@/config/academy';
import { contact } from '@/config/contact';
import { useWhatsAppUrl } from '@/hooks/useWhatsApp';
import { courses } from '@/data/courses';

const linkClass = 'inline-flex min-h-9 items-center text-sm text-ink transition-colors hover:text-primary hover:underline';

export function Footer() {
  const { t } = useTranslation();
  const getWhatsAppUrl = useWhatsAppUrl();
  const footerCourses = courses.filter((c) => (academy.footerCourseIds as readonly string[]).includes(c.id));

  return (
    <footer className="border-t border-line bg-paper">
      <Container className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div className="sm:col-span-2 lg:col-span-1">
          <Logo />
          <p className="mt-4 max-w-xs text-sm text-muted">{t('brand.description')}</p>
        </div>

        <nav aria-label={t('footer.quickLinks')}>
          <h2 className="text-base">{t('footer.quickLinks')}</h2>
          <ul className="mt-3 space-y-0.5">
            <li><Link className={linkClass} to="/">{t('nav.home')}</Link></li>
            <li><Link className={linkClass} to="/about">{t('nav.about')}</Link></li>
            <li><Link className={linkClass} to="/courses">{t('nav.courses')}</Link></li>
            <li><Link className={linkClass} to="/teachers">{t('nav.teachers')}</Link></li>
            <li><Link className={linkClass} to="/#method">{t('nav.method')}</Link></li>
            <li><Link className={linkClass} to="/contact">{t('nav.contact')}</Link></li>
          </ul>
        </nav>

        <nav aria-label={t('footer.courses')}>
          <h2 className="text-base">{t('footer.courses')}</h2>
          <ul className="mt-3 space-y-0.5">
            {footerCourses.map((c) => (
              <li key={c.id}>
                <Link className={linkClass} to={`/courses/${c.slug}`}>
                  {t(`courses.items.${c.id}.title`)}
                </Link>
              </li>
            ))}
            <li>
              <Link className={`${linkClass} font-semibold text-primary`} to="/courses">
                {t('common.viewAllCourses')}
              </Link>
            </li>
          </ul>
        </nav>

        <div>
          <h2 className="text-base">{t('footer.contact')}</h2>
          <ul className="mt-3 space-y-1">
            <li>
              <a className={`${linkClass} gap-2`} href={getWhatsAppUrl('general')} target="_blank" rel="noopener noreferrer">
                <MessageCircle aria-hidden="true" className="size-4 text-primary" />
                <span>{t('common.whatsapp')}: </span>
                <bdi dir="ltr">{contact.whatsappDisplay}</bdi>
              </a>
            </li>
            <li>
              <a className={`${linkClass} gap-2`} href={`mailto:${contact.email}`}>
                <Mail aria-hidden="true" className="size-4 text-primary" />
                <bdi dir="ltr">{contact.email}</bdi>
              </a>
            </li>
            <li>
              <a className={`${linkClass} gap-2`} href={`tel:${contact.phone.replace(/[^\d+]/g, '')}`}>
                <Phone aria-hidden="true" className="size-4 text-primary" />
                <bdi dir="ltr">{contact.phone}</bdi>
              </a>
            </li>
            {academy.socialLinks.map((s) => (
              <li key={s.href}>
                <a className={linkClass} href={s.href} target="_blank" rel="noopener noreferrer">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </Container>

      <div className="border-t border-line">
        <Container className="flex flex-col items-center justify-between gap-4 py-5 sm:flex-row">
          <p className="text-center text-sm text-muted">
            {t('footer.rights', { year: new Date().getFullYear(), name: t('brand.name') })}
          </p>
          <LanguageSelector placement="up" />
        </Container>
      </div>
    </footer>
  );
}
