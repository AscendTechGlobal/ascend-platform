'use client'

import { useEffect } from 'react'
import { trackEvent } from '@/lib/analytics'

export default function NotFoundTracker() {
  useEffect(() => {
    trackEvent('page_not_found', { page_location: window.location.href, page_path: window.location.pathname })
  }, [])

  return null
}
