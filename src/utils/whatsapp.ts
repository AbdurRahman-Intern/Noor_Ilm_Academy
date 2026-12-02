import { contact } from '@/config/contact';

/**
 * Builds an official WhatsApp click-to-chat URL:
 *   https://wa.me/<countrycode+number>?text=<url-encoded message>
 *
 * The number comes from config/contact.ts only.
 */
export function buildWhatsAppUrl(message: string, number: string = contact.whatsappNumber): string {
  const digits = number.replace(/\D/g, '');
  const text = encodeURIComponent(message);
  return `https://wa.me/${digits}?text=${text}`;
}

/** mailto link with a pre-filled subject and body. */
export function buildMailtoUrl(subject: string, body: string): string {
  return `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
