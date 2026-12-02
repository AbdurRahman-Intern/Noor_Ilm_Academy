/**
 * Single source of truth for every contact detail on the site.
 * Never hardcode the WhatsApp number, email or phone anywhere else.
 *
 * !! These are PLACEHOLDERS. Replace them with the academy's real details. !!
 *
 * whatsappNumber: digits only, with country code, no "+" and no spaces
 *                 (the wa.me format). Example: "93700123456".
 */
export const contact = {
  whatsappNumber: '+93 77 091 9175',
  whatsappDisplay: '+93 77 091 9175',
  email: 'info@example.com',
  phone: '0093 77 091 9175',
  /** Set to false once the real details above have been entered. */
  isPlaceholder: true,
} as const;
