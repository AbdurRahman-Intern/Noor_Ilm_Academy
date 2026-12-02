import { MessageCircle } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useWhatsAppUrl } from '@/hooks/useWhatsApp';

/** Floating WhatsApp button shown on every page. Sits at the inline-end corner (mirrors in RTL). */
export function WhatsAppFloat() {
  const { t } = useTranslation();
  const getUrl = useWhatsAppUrl();
  return (
    <a
      href={getUrl('general')}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t('common.contactWhatsApp')}
      className="fixed bottom-4 end-4 z-40 inline-flex min-h-14 items-center gap-2 rounded-full bg-whatsapp px-4 text-white shadow-lift transition-colors hover:bg-whatsapp-700 sm:bottom-6 sm:end-6 sm:px-5"
      style={{ marginBottom: 'env(safe-area-inset-bottom)' }}
    >
      <MessageCircle aria-hidden="true" className="size-6" />
      <span className="hidden text-sm font-semibold sm:inline">{t('common.whatsapp')}</span>
    </a>
  );
}
