import type { Metadata } from 'next'
import './globals.css'
import { Toaster } from '@/components/ui/sonner'
import { getLocale } from 'next-intl/server'
import Analytics from '@/components/analytics/Analytics'
import CookieConsent from '@/components/analytics/CookieConsent'
import { siteConfig } from '@/data/site'

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: 'Ascend Tech Global',
    template: '%s | Ascend Tech Global',
  },
  description:
    'Automação, inteligência artificial e desenvolvimento de sistemas para empresas que querem crescer com eficiência, controle e escala.',
  icons: {
    icon: '/favicon.ico',
  },
  openGraph: {
    type: 'website',
    siteName: 'Ascend Tech Global',
    title: 'Ascend Tech Global',
    description:
      'Automação, inteligência artificial e desenvolvimento de sistemas para empresas que querem crescer com eficiência, controle e escala.',
    url: 'https://ascendtechglobal.com',
    locale: 'pt_BR',
    images: [{ url: '/file_000.png', width: 1200, height: 630, alt: 'Ascend Tech Global' }],
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/file_000.png'],
    title: 'Ascend Tech Global',
    description:
      'Automação, inteligência artificial e desenvolvimento de sistemas para empresas que querem crescer com eficiência, controle e escala.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
    other: process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION
      ? { 'msvalidate.01': process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION }
      : undefined,
  },
}

/**
 * Root layout — wraps every route (public, auth, admin).
 * Uses getLocale() from next-intl to set <html lang> dynamically per request.
 * Admin routes (outside [locale] segment) receive the default locale (pt-BR).
 */
export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  // getLocale() reads the locale resolved by next-intl's request config.
  // For admin routes (outside [locale]) it returns the fallback (pt-BR).
  const locale = await getLocale()

  return (
    <html
      lang={locale}
      className="dark"
      suppressHydrationWarning
    >
      <body className="space-bg min-h-screen antialiased">
        <a href="#main-content" className="skip-link">Pular para o conteúdo principal</a>
        {children}
        <Toaster
          theme="dark"
          toastOptions={{
            style: {
              background: '#0a0a0a',
              border: '1px solid rgba(59,130,246,0.2)',
              color: 'white',
            },
          }}
        />
        <CookieConsent />
        <Analytics />
      </body>
    </html>
  )
}
