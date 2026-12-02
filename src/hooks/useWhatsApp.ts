import { useCallback } from 'react';
import { useTranslation } from 'react-i18next';
import { buildWhatsAppUrl } from '@/utils/whatsapp';

export type WhatsAppKind = 'general' | 'course' | 'teacher';

// A type alias (not an interface) so it is assignable to i18next's string-indexed options
export type WhatsAppParams = {
  course?: string;
  teacher?: string;
};

/**
 * Returns a function that builds a WhatsApp URL whose message is written in the
 * currently selected language (templates live in the locale files: whatsapp.*).
 */
export function useWhatsAppUrl() {
  const { t } = useTranslation();
  return useCallback(
    (kind: WhatsAppKind = 'general', params: WhatsAppParams = {}) =>
      buildWhatsAppUrl(t(`whatsapp.${kind}`, params)),
    [t],
  );
}
