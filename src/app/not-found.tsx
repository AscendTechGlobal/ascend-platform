import type { Metadata } from 'next'
import NotFoundTracker from '@/components/analytics/NotFoundTracker'

export const metadata: Metadata = {
  title: 'Page not found',
  robots: { index: false, follow: false },
}

export default function NotFound() {
  return <main id="main-content" className="mx-auto flex min-h-screen max-w-3xl items-center px-6 text-center"><NotFoundTracker /><div><p className="text-sm font-semibold text-blue-300">404</p><h1 className="mt-3 text-4xl font-semibold text-white">Page not found</h1><p className="mt-4 text-white/65">The page you requested does not exist or is no longer available.</p></div></main>
}
