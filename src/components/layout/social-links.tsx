'use client'

import { Instagram, Facebook, Mail, MessageCircle } from 'lucide-react'
import { useI18n } from '@/lib/i18n/provider'
import { FACEBOOK_HANDLE, FACEBOOK_URL, INSTAGRAM_HANDLE, INSTAGRAM_URL, SUPPORT_EMAIL } from '@/lib/contact'

/**
 * Official Mali Vivah channels only: Instagram, Facebook, the official
 * email, and — once an admin sets it in Admin → WhatsApp — the WhatsApp
 * community invite. No personal phone/WhatsApp number is ever rendered here.
 */
export function SocialLinks({
  whatsappCommunityLink,
  dark = false,
  showEmail = true,
}: {
  /** Admin-configured WhatsApp community invite link, when set. */
  whatsappCommunityLink?: string | null
  /** Render for dark (maroon) backgrounds such as the footer / login panel. */
  dark?: boolean
  showEmail?: boolean
}) {
  const { t } = useI18n()

  const links = [
    {
      href: INSTAGRAM_URL,
      label: `Instagram ${INSTAGRAM_HANDLE}`,
      Icon: Instagram,
    },
    {
      href: FACEBOOK_URL,
      label: `Facebook ${FACEBOOK_HANDLE}`,
      Icon: Facebook,
    },
    ...(whatsappCommunityLink
      ? [{ href: whatsappCommunityLink, label: t('landing.community'), Icon: MessageCircle }]
      : []),
    ...(showEmail
      ? [{ href: `mailto:${SUPPORT_EMAIL}`, label: `${t('landing.email')}: ${SUPPORT_EMAIL}`, Icon: Mail }]
      : []),
  ]

  return (
    <div className="flex flex-wrap items-center gap-2.5">
      {links.map(({ href, label, Icon }) => (
        <a
          key={label}
          href={href}
          {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
          aria-label={label}
          title={label}
          className={
            dark
              ? 'grid h-11 w-11 place-items-center rounded-full border border-white/15 bg-white/5 text-white transition-colors hover:border-gold-400/50 hover:text-gold-300'
              : 'grid h-11 w-11 place-items-center rounded-full border border-stone-200 bg-white text-maroon shadow-sm transition-colors hover:border-gold-400 hover:text-gold-700'
          }
        >
          <Icon className="h-5 w-5" aria-hidden />
        </a>
      ))}
    </div>
  )
}
