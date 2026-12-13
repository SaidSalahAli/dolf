import type { Metadata, Viewport } from 'next'
import { headers } from 'next/headers'
import NavBar from '@/components/layout/NavBar'
import MotionRoot from '@/components/layout/MotionRoot'

// Fonts are bundled and served from this site: no requests to third-party font hosts.
import '@fontsource/ibm-plex-sans/300.css'
import '@fontsource/ibm-plex-sans/400.css'
import '@fontsource/ibm-plex-sans/500.css'
import '@fontsource/ibm-plex-sans-condensed/400.css'
import '@fontsource/ibm-plex-sans-condensed/500.css'
import '@fontsource/ibm-plex-sans-condensed/600.css'
import '@fontsource/ibm-plex-sans-arabic/400.css'
import '@fontsource/ibm-plex-sans-arabic/500.css'

// Design system, in order: tokens, base, components, section patterns, homepage moments
import '@/styles/tokens.css'
import '@/styles/base.css'
import '@/styles/ui.css'
import '@/styles/sections.css'
import '@/styles/home.css'

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://dolftech.com'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: 'Dolf Technologies — AI capability engineering and digital transformation',
  description: 'Twenty years of capability, engineered for AI. Dolf Technologies helps governments and enterprises across the GCC build the skills, platforms and intelligence they need next.',
  alternates: { canonical: '/' },
  openGraph: { type: 'website', siteName: 'Dolf Technologies', title: 'Dolf Technologies — Twenty years of capability. Engineered for AI.', description: 'Saudi-rooted AI capability engineering and digital transformation, since 2006.', url: '/' },
  robots: { index: true, follow: true },
  formatDetection: { telephone: false, email: false, address: false },
}

export const viewport: Viewport = { themeColor: '#071530', width: 'device-width', initialScale: 1 }

// Runs before first paint. Marks the page as animated (so elements start in their pre-motion
// state) and, on the homepage on desktop, shows the opening screen at once. If the motion code
// has not started within 6 seconds, everything falls back to its plain, visible state.
const preload = `(function(){var d=document.documentElement;if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;d.classList.add('mo');if(location.pathname==='/'&&matchMedia('(min-width: 901px) and (min-height: 560px)').matches){d.classList.add('gated','pre')}setTimeout(function(){if(!d.classList.contains('motion-ready'))d.classList.remove('gated','pre','mo')},6000)})()`

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  // Reading the request headers renders every page per request, so each gets its own CSP nonce.
  const nonce = (await headers()).get('x-nonce') ?? undefined
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script nonce={nonce} dangerouslySetInnerHTML={{ __html: preload }} />
      </head>
      <body>
        <NavBar />
        {children}
        <MotionRoot />
      </body>
    </html>
  )
}
