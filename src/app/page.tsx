import { HeroSection } from '@/components/home/hero-section'
import { WhyChooseSection } from '@/components/home/why-choose-section'
import { SearchMatchesSection } from '@/components/home/search-matches-section'
import { FeaturedProfilesSection } from '@/components/home/featured-profiles-section'
import { HowItWorksSection } from '@/components/home/how-it-works-section'
import { SuccessStoriesSection } from '@/components/home/success-stories-section'
import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { isSupabaseConfigured } from '@/lib/env'
import {
  RegisterCtaSection,
  WhatsAppCommunitySection,
} from '@/components/home/whatsapp-register-sections'

/**
 * Homepage (PRD AF):
 *   Hero (community message + trust sub-line)
 *   → Why choose Mali Vivah
 *   → How it works (4 honest steps)
 *   → Basic search band (bride/groom, age, location)
 *   → Featured profiles (DB, admin-curated)
 *   → Success stories (DB, honest empty state — no fabricated claims)
 *   → WhatsApp community CTA (admin-configured, safe fallback)
 *   → Register CTA (free entry + packages)
 */
export default async function HomePage() {
  // Login-first: signed-out visitors start at /login (the middleware enforces
  // this for every route; this check keeps the homepage itself safe even if
  // the middleware matcher ever changes).
  if (isSupabaseConfigured) {
    const supabase = createClient()
    const {
      data: { user },
    } = await supabase.auth.getUser()
    if (!user) redirect('/login')
  }

  return (
    <>
      <HeroSection />
      <WhyChooseSection />
      <HowItWorksSection />
      <SearchMatchesSection />
      <FeaturedProfilesSection />
      <SuccessStoriesSection />
      <WhatsAppCommunitySection />
      <RegisterCtaSection />
    </>
  )
}
