import type { Metadata } from 'next'
import Link from 'next/link'
import {
  BadgeCheck,
  Clock,
  Eye,
  Facebook,
  HeartHandshake,
  Instagram,
  Lock,
  Mail,
  MessageCircle,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
} from 'lucide-react'
import { FACEBOOK_HANDLE, FACEBOOK_URL, INSTAGRAM_HANDLE, INSTAGRAM_URL, SUPPORT_EMAIL } from '@/lib/contact'
import { getSiteContent, getWhatsAppConfig, supportWhatsappLink } from '@/lib/site-config'
import { getServerT } from '@/lib/i18n/server'

export const metadata: Metadata = {
  title: 'About Us',
  description:
    'Mali Vivah is a matrimonial platform built for the Mali Samaj — privacy-first, paid-member-visible, and honest in everything it shows you. Reach the team by email or on our official social channels below.',
}

export const dynamic = 'force-dynamic'

const PRINCIPLES = [
  { icon: Lock, titleKey: 'about.p1.title', bodyKey: 'about.p1.body' },
  { icon: BadgeCheck, titleKey: 'about.p2.title', bodyKey: 'about.p2.body' },
  { icon: ShieldCheck, titleKey: 'about.p3.title', bodyKey: 'about.p3.body' },
  { icon: Sparkles, titleKey: 'about.p4.title', bodyKey: 'about.p4.body' },
  { icon: Eye, titleKey: 'about.p5.title', bodyKey: 'about.p5.body' },
  { icon: HeartHandshake, titleKey: 'about.p6.title', bodyKey: 'about.p6.body' },
]

export default async function AboutPage() {
  const t = getServerT()
  // Admin-managed copy (PRD M) + WhatsApp configuration (PRD N). Every value
  // below has a built-in fallback, so the page is identical when the tables
  // are empty.
  const [wa, aboutIntro, aboutCta, contactIntro] = await Promise.all([
    getWhatsAppConfig(),
    getSiteContent('about_intro'),
    getSiteContent('about_cta'),
    getSiteContent('contact_intro'),
  ])

  return (
    <>
      {/* 1 · About us */}
      <section className="bg-cream">
        <div className="container-page py-12 sm:py-16">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-[13px] font-semibold uppercase tracking-[0.34em] text-gold-700">
              {t('about.kicker')}
            </p>
            <h1 className="mt-3 font-display text-4xl font-bold text-maroon sm:text-5xl">
              {t('about.title')}
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-stone-600 sm:text-base">
              {aboutIntro?.body ??
                'Mali Vivah began with a simple observation: families in the Mali community deserve a matrimonial space that behaves like our own community does — private by default, respectful of boundaries, and honest about what it can and cannot do.'}
            </p>
          </div>

          <div className="mx-auto mt-12 grid max-w-5xl grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {PRINCIPLES.map((p) => (
              <div key={p.titleKey} className="card p-6">
                <p.icon className="h-6 w-6 text-gold-600" aria-hidden />
                <h2 className="mt-3 font-display text-lg font-bold text-maroon">{t(p.titleKey)}</h2>
                <p className="mt-2 text-sm leading-relaxed text-stone-600">{t(p.bodyKey)}</p>
              </div>
            ))}
          </div>

          <div className="mx-auto mt-12 max-w-3xl rounded-[26px] bg-maroon-deep px-8 py-10 text-center text-white">
            <h2 className="font-display text-2xl font-bold sm:text-3xl">
              {aboutCta?.title ?? 'Same community. Brighter tomorrows.'}
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm text-white/75">
              {aboutCta?.body ??
                'Registration is free. Build your profile, add your family photo, and upgrade when you are ready to be found.'}
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Link
                href="/register"
                className="inline-flex items-center justify-center rounded-full bg-gold-400 px-6 py-2.5 text-sm font-bold text-maroon-deep hover:bg-gold-300"
              >
                {t('about.cta.register')}
              </Link>
              <a
                href="#contact"
                className="inline-flex items-center justify-center rounded-full border border-white/40 px-6 py-2.5 text-sm font-bold text-white hover:bg-white/10"
              >
                {t('about.cta.talk')}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2 · Contact us */}
      <section id="contact" className="scroll-mt-24 border-t border-stone-200/70 bg-cream">
        <div className="container-page py-12 sm:py-16">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-[13px] font-semibold uppercase tracking-[0.34em] text-gold-700">
              {t('contact.kicker')}
            </p>
            <h2 className="mt-3 font-display text-4xl font-bold text-maroon sm:text-5xl">
              {t('contact.title')}
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-sm text-stone-600 sm:text-base">
              {contactIntro?.body ??
                'Questions about a package, a profile, or help finishing registration — a person reads every message.'}
            </p>
          </div>

          <div className="mx-auto mt-12 grid max-w-4xl grid-cols-1 gap-6 sm:grid-cols-2">
            <a
              href={`mailto:${SUPPORT_EMAIL}`}
              className="card flex items-start gap-4 p-6 transition-shadow hover:shadow-card-float"
            >
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-brand-50 text-brand-700">
                <Mail className="h-5 w-5" />
              </span>
              <span>
                <span className="font-display text-lg font-bold text-maroon">{t('contact.email.label')}</span>
                <span className="mt-1 block text-sm text-stone-600">
                  {SUPPORT_EMAIL} — {t('contact.email.body')}
                </span>
              </span>
            </a>

{supportWhatsappLink(wa, 'Namaskar, I need help with Mali Vivah') && (
            <a
              href={supportWhatsappLink(wa, 'Namaskar, I need help with Mali Vivah') ?? undefined}
              target="_blank"
              rel="noopener noreferrer"
              className="card flex items-start gap-4 p-6 transition-shadow hover:shadow-card-float"
            >
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-emerald-50 text-emerald-700">
                <MessageCircle className="h-5 w-5" />
              </span>
              <span>
                <span className="font-display text-lg font-bold text-maroon">{t('contact.whatsapp.label')}</span>
                <span className="mt-1 block text-sm text-stone-600">
                  {t('contact.whatsapp.body')}
                </span>
              </span>
            </a>
            )}

            {wa.communityLink && (
              <a
                href={wa.communityLink}
                target="_blank"
                rel="noopener noreferrer"
                className="card flex items-start gap-4 p-6 transition-shadow hover:shadow-card-float"
              >
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-emerald-50 text-emerald-700">
                  <HeartHandshake className="h-5 w-5" />
                </span>
                <span>
                  <span className="font-display text-lg font-bold text-maroon">
                    {t('contact.community.label')}
                  </span>
                  <span className="mt-1 block text-sm text-stone-600">
                    {t('contact.community.body')}
                  </span>
                </span>
              </a>
            )}

            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="card flex items-start gap-4 p-6 transition-shadow hover:shadow-card-float"
            >
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-brand-50 text-brand-700">
                <Instagram className="h-5 w-5" />
              </span>
              <span>
                <span className="font-display text-lg font-bold text-maroon">Instagram {INSTAGRAM_HANDLE}</span>
                <span className="mt-1 block text-sm text-stone-600">{t('contact.instagram.body')}</span>
              </span>
            </a>

            <a
              href={FACEBOOK_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="card flex items-start gap-4 p-6 transition-shadow hover:shadow-card-float"
            >
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-brand-50 text-brand-700">
                <Facebook className="h-5 w-5" />
              </span>
              <span>
                <span className="font-display text-lg font-bold text-maroon">Facebook {FACEBOOK_HANDLE}</span>
                <span className="mt-1 block text-sm text-stone-600">{t('contact.facebook.body')}</span>
              </span>
            </a>

            <div className="card flex items-start gap-4 p-6">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-stone-100 text-stone-600">
                <Clock className="h-5 w-5" />
              </span>
              <span>
                <span className="font-display text-lg font-bold text-maroon">{t('contact.hours.label')}</span>
                <span className="mt-1 block text-sm text-stone-600">
                  {t('contact.hours.body')}
                </span>
              </span>
            </div>
          </div>

          <div className="mx-auto mt-10 max-w-4xl rounded-2xl border border-brand-200 bg-brand-50 px-6 py-5 text-sm text-brand-900">
            <p className="flex items-start gap-2.5">
              <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0" />
              <span>
                <span className="font-bold">Report a profile:</span> please use the{' '}
                <span className="font-semibold">Report</span> button on the profile itself — it
                attaches the exact member record for our review team. For anything urgent, email us
                with <span className="font-semibold">[URGENT]</span> in the subject.
              </span>
            </p>
          </div>

          <p className="mx-auto mt-8 max-w-4xl text-center text-sm text-stone-600">
            Facing payment trouble? Go to{' '}
            <Link href="/packages" className="font-semibold text-maroon underline underline-offset-2">
              Packages
            </Link>{' '}
            — a completed payment activates automatically within a minute. If it didn&apos;t, email
            the payment receipt and we will sort it out the same day.
          </p>
        </div>
      </section>
    </>
  )
}
