'use client'

export type AnalyticsParameters = Record<string, string | number | boolean | undefined>

declare global {
  interface Window {
    dataLayer?: unknown[]
    gtag?: (...args: unknown[]) => void
  }
}

const consentKey = 'ascend-analytics-consent'

export function hasAnalyticsConsent() {
  return typeof window !== 'undefined' && window.localStorage.getItem(consentKey) === 'granted'
}

/** Sends one event through the single active measurement path (GTM or direct GA4). */
export function trackEvent(name: string, parameters: AnalyticsParameters = {}) {
  if (!hasAnalyticsConsent()) return

  const payload = Object.fromEntries(Object.entries(parameters).filter(([, value]) => value !== undefined))
  if (document.documentElement.dataset.analyticsMode === 'gtm') {
    window.dataLayer?.push({ event: name, ...payload })
    return
  }

  window.gtag?.('event', name, payload)
}
