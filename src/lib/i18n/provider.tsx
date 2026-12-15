'use client'

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { defaultLocale, locales, translate, type Locale } from './dictionaries'
import { LOCALE_COOKIE } from './server-cookie'

const STORAGE_KEY = 'mali-vivah:locale'

type I18nValue = {
  locale: Locale
  setLocale: (locale: Locale) => void
  t: (key: string) => string
}

const I18nContext = createContext<I18nValue | null>(null)

function isLocale(value: string | null): value is Locale {
  return Boolean(value && (locales as readonly string[]).includes(value))
}

function persistLocale(next: Locale) {
  window.localStorage.setItem(STORAGE_KEY, next)
  // Cookie (read by Server Components via getServerLocale) so the chosen
  // language survives full page loads and applies on EVERY page — including
  // server-rendered pages — not just client-rendered homepage sections.
  document.cookie = `${LOCALE_COOKIE}=${next}; path=/; max-age=31536000; samesite=lax`
  document.documentElement.lang = next
}

export function I18nProvider({
  children,
  initialLocale = defaultLocale,
}: {
  children: React.ReactNode
  /** Locale from the request cookie, resolved on the server (no flash of English). */
  initialLocale?: Locale
}) {
  const [locale, setLocaleState] = useState<Locale>(initialLocale)

  useEffect(() => {
    // Honour a language chosen before the cookie existed (localStorage only),
    // then keep cookie + storage in sync with whatever is active.
    const stored = window.localStorage.getItem(STORAGE_KEY)
    if (isLocale(stored) && stored !== initialLocale) {
      setLocaleState(stored)
      persistLocale(stored)
      return
    }
    persistLocale(initialLocale)
    // Only on first mount.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    document.documentElement.lang = locale
  }, [locale])

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next)
    persistLocale(next)
  }, [])

  const value = useMemo<I18nValue>(
    () => ({ locale, setLocale, t: (key: string) => translate(locale, key) }),
    [locale, setLocale]
  )

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>
}

export function useI18n(): I18nValue {
  const ctx = useContext(I18nContext)
  if (!ctx) throw new Error('useI18n must be used inside <I18nProvider>')
  return ctx
}
