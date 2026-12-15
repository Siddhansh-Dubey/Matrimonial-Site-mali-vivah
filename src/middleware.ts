import { NextResponse, type NextRequest } from 'next/server'
import { createServerClient, type CookieOptions } from '@supabase/ssr'
import { env, isSupabaseConfigured } from '@/lib/env'

/**
 * Session refresh + login-first gate.
 *
 * Mali Vivah is a members-first site: a visitor who is not signed in is
 * taken straight to /login (which introduces the platform and points to
 * registration) instead of landing on the public homepage, and cannot
 * browse member pages (homepage, browse/search, packages, stories, about,
 * profile…) until they sign in. Only the pages a visitor genuinely needs
 * before having an account stay public:
 *
 *   /login, /register            — sign in / create the free account
 *   /terms-and-conditions,
 *   /privacy-policy,
 *   /cancellation-and-refund     — legal pages linked from login/register/footer
 *   /contact                     — stub that redirects to /about#contact
 *   /api/*                       — route handlers enforce their own auth
 *                                  (the Razorpay webhook has no user session)
 *
 * After login the visitor is returned to the page they asked for via the
 * sanitised `?next=` parameter the login form already honours. Signed-in
 * members who revisit /login or /register are sent on to that target (or
 * the homepage) instead of seeing the form again.
 *
 * When Supabase is not configured yet (fresh local setup) the gate is
 * skipped entirely so the setup notices in the UI can render.
 */
const PUBLIC_PATHS = [
  '/login',
  '/register',
  '/terms-and-conditions',
  '/privacy-policy',
  '/cancellation-and-refund',
  '/contact',
]

function isPublicPath(pathname: string): boolean {
  if (pathname.startsWith('/api/')) return true
  return PUBLIC_PATHS.some((p) => pathname === p || pathname.startsWith(`${p}/`))
}

/** Copy any refreshed session cookies onto a redirect response. */
function withCookies(from: NextResponse, to: NextResponse): NextResponse {
  from.cookies.getAll().forEach((cookie) => to.cookies.set(cookie))
  return to
}

export async function middleware(request: NextRequest) {
  let response = NextResponse.next({ request: { headers: request.headers } })

  if (!isSupabaseConfigured) return response

  const supabase = createServerClient(env.supabaseUrl, env.supabaseAnonKey, {
    cookies: {
      get(name: string) {
        return request.cookies.get(name)?.value
      },
      set(name: string, value: string, options: CookieOptions) {
        request.cookies.set({ name, value, ...options })
        response = NextResponse.next({ request: { headers: request.headers } })
        response.cookies.set({ name, value, ...options })
      },
      remove(name: string, options: CookieOptions) {
        request.cookies.set({ name, value: '', ...options })
        response = NextResponse.next({ request: { headers: request.headers } })
        response.cookies.set({ name, value: '', ...options })
      },
    },
  })

  const {
    data: { user },
  } = await supabase.auth.getUser()

  const { pathname, search } = request.nextUrl

  if (!user && !isPublicPath(pathname)) {
    const url = request.nextUrl.clone()
    url.pathname = '/login'
    url.search = ''
    // The homepage is the default destination after login; anything deeper
    // is remembered so members land where they originally wanted to go.
    if (pathname !== '/') url.searchParams.set('next', `${pathname}${search}`)
    return withCookies(response, NextResponse.redirect(url))
  }

  if (user && (pathname === '/login' || pathname === '/register')) {
    const next = request.nextUrl.searchParams.get('next')
    const url = request.nextUrl.clone()
    url.pathname = next && next.startsWith('/') && !next.startsWith('//') ? next : '/'
    url.search = ''
    return withCookies(response, NextResponse.redirect(url))
  }

  return response
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)'],
}
