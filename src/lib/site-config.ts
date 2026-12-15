import 'server-only'

import { createClient } from '@/lib/supabase/server'
import { isSupabaseConfigured } from '@/lib/env'
import { SUPPORT_EMAIL } from '@/lib/contact'

/**
 * Authoritative, admin-managed site configuration.
 *
 * The WhatsApp community link and editable website copy live in the database
 * (`whatsapp_config`, `site_content` — migration 20260919020000), managed
 * from /admin/whatsapp and /admin/content.
 *
 * Mali Vivah publishes NO phone / WhatsApp support number (official contact
 * is the email + social profiles in `src/lib/contact.ts`), so there is no
 * static number to fall back to: `supportLink` / `supportNumber` are only
 * populated when an admin has deliberately saved an official business
 * WhatsApp number in the database. The number seeded by the original
 * migration (`919000000000`) was a placeholder and is ignored here (and
 * cleared by migration 20260922000000).
 */

export type WhatsAppConfig = {
  /** Join-the-community invite link (https://chat.whatsapp.com/…). Null until an admin sets one. */
  communityLink: string | null
  /** Prebuilt official business chat link (https://wa.me/…). Null when no official number is configured. */
  supportLink: string | null
  /** Digits only, with country code. Null when no official number is configured. */
  supportNumber: string | null
  supportEmail: string
  /** True when the values came from the database (false = not configured). */
  fromDatabase: boolean
}

/** Placeholder number seeded by migration 20260919020000 — never display it. */
const PLACEHOLDER_SUPPORT_NUMBER = '919000000000'

function emptyWhatsAppConfig(): WhatsAppConfig {
  return {
    communityLink: null,
    supportLink: null,
    supportNumber: null,
    supportEmail: SUPPORT_EMAIL,
    fromDatabase: false,
  }
}

/**
 * The live WhatsApp configuration. Never throws — an unreachable database or
 * an empty/invalid row simply means "no WhatsApp link configured", and the
 * UI hides its WhatsApp buttons instead of linking to a personal or
 * placeholder number.
 */
export async function getWhatsAppConfig(): Promise<WhatsAppConfig> {
  if (!isSupabaseConfigured) return emptyWhatsAppConfig()
  try {
    const supabase = createClient()
    const { data, error } = await supabase.rpc('get_whatsapp_config')
    if (error) return emptyWhatsAppConfig()
    const cfg = data as {
      community_link?: string | null
      support_link?: string | null
      support_number?: string | null
    } | null
    if (!cfg) return emptyWhatsAppConfig()

    const rawNumber = (cfg.support_number ?? '').replace(/\D/g, '')
    const supportNumber =
      /^91\d{10}$/.test(rawNumber) && rawNumber !== PLACEHOLDER_SUPPORT_NUMBER ? rawNumber : null

    const communityLink =
      cfg.community_link && /^https:\/\/(chat\.whatsapp\.com|wa\.me)\/.+/.test(cfg.community_link)
        ? cfg.community_link
        : null

    return {
      communityLink,
      supportLink: supportNumber ? `https://wa.me/${supportNumber}` : null,
      supportNumber,
      supportEmail: SUPPORT_EMAIL,
      fromDatabase: true,
    }
  } catch {
    return emptyWhatsAppConfig()
  }
}

/**
 * Build an official-business wa.me link with a prefilled (encoded) message.
 * Returns null when no official WhatsApp number is configured, so callers
 * can hide the button rather than link anywhere unofficial.
 */
export function supportWhatsappLink(cfg: WhatsAppConfig, prefill?: string): string | null {
  if (!cfg.supportNumber) return null
  if (!prefill) return cfg.supportLink
  return `https://wa.me/${cfg.supportNumber}?text=${encodeURIComponent(prefill)}`
}

export type ContentBlock = {
  title: string
  body: string
}

/**
 * One editable copy block by key. Returns null when the block is missing or
 * inactive so the caller renders its built-in fallback copy.
 */
export async function getSiteContent(key: string): Promise<ContentBlock | null> {
  if (!isSupabaseConfigured) return null
  try {
    const supabase = createClient()
    const { data, error } = await supabase.rpc('get_site_content', { p_key: key })
    if (error) return null
    const block = data as { title?: string | null; body?: string | null } | null
    if (!block || !block.body) return null
    return { title: block.title ?? '', body: block.body }
  } catch {
    return null
  }
}
