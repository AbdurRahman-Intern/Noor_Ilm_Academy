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
  whatsappNumber: '0093770919175',
  whatsappDisplay: '0093770919175',
  email: 'info@example.com',
  phone: '0093770919175',
  /** Set to false once the real details above have been entered. */
  isPlaceholder: true,
} as const;
