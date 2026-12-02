import type { ReactNode } from 'react';
import { MessageCircle } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { LinkButton, type ButtonSize, type ButtonVariant } from '@/components/ui/Button';
import { useWhatsAppUrl, type WhatsAppKind, type WhatsAppParams } from '@/hooks/useWhatsApp';

interface Props {
  kind?: WhatsAppKind;
  params?: WhatsAppParams;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children?: ReactNode;
}

/**
 * Inline WhatsApp call-to-action. The message is generated in the selected
 * language, and the number comes from config/contact.ts.
 */
export function WhatsAppButton({ kind = 'general', params, variant = 'whatsapp', size, className, children }: Props) {
  const { t } = useTranslation();
  const getUrl = useWhatsAppUrl();
  return (
    <LinkButton href={getUrl(kind, params)} external variant={variant} size={size} className={className}>
      <MessageCircle aria-hidden="true" className="size-5 shrink-0" />
      {children ?? t('common.whatsapp')}
    </LinkButton>
  );
}
