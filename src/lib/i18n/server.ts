import 'server-only'

import { cookies } from 'next/headers'
import { defaultLocale, locales, translate, type Locale } from './dictionaries'
import { LOCALE_COOKIE } from './server-cookie'

export { LOCALE_COOKIE }

/** The locale for this request, from the cookie the language toggle maintains. */
export function getServerLocale(): Locale {
  try {
    const value = cookies().get(LOCALE_COOKIE)?.value
    if (value && (locales as readonly string[]).includes(value)) return value as Locale
  } catch {
    // Outside a request scope — fall through to the default locale.
  }
  return defaultLocale
}

/** Translate a dictionary key for the current request locale (Server Components). */
export function getServerT(): (key: string) => string {
  const locale = getServerLocale()
  return (key: string) => translate(locale, key)
}
