/**
 * Single source of truth for Mali Vivah's OFFICIAL public contact channels.
 *
 * Only official website / business channels belong here — never a personal
 * mobile number. Mali Vivah does not publish a phone / helpline number:
 * support is handled over email and the official social channels below.
 *
 * The WhatsApp *community* invite link is intentionally NOT hard-coded:
 * it is operator-managed in the database (`whatsapp_config`, migration
 * 20260919020000) from Admin → WhatsApp, and read via `getWhatsAppConfig()`
 * in `src/lib/site-config.ts`. Until an admin sets that link, no WhatsApp
 * button is rendered — the site never falls back to a personal or
 * placeholder `wa.me/<number>` link.
 */
export const SUPPORT_EMAIL = 'mali.vivah2001@gmail.com'

/** Official Instagram profile (@mali.vivah). Tracking parameters stripped. */
export const INSTAGRAM_URL = 'https://www.instagram.com/mali.vivah'
export const INSTAGRAM_HANDLE = '@mali.vivah'

/** Official Facebook profile — same handle as the Instagram profile. */
export const FACEBOOK_URL = 'https://www.facebook.com/mali.vivah'
export const FACEBOOK_HANDLE = '@mali.vivah'
