'use client'

import Script from 'next/script'
import { useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'
import { trackEvent } from '@/lib/analytics'

const consentKey = 'ascend-analytics-consent'
const measurementId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID
const gtmId = process.env.NEXT_PUBLIC_GTM_ID
const clarityId = process.env.NEXT_PUBLIC_CLARITY_ID

function eventName(target: Element) {
  const href = target.getAttribute('href') || ''
  if (href.includes('wa.me') || href.includes('whatsapp')) return 'whatsapp_click'
  if (href.startsWith('mailto:')) return 'email_click'
  if (href.startsWith('tel:')) return 'phone_click'
  if (target.hasAttribute('download') || /\.(pdf|docx?|xlsx?|zip)$/i.test(href)) return 'file_download'
  if (href.startsWith('http') && !href.includes(window.location.hostname)) return 'outbound_click'
  return 'cta_click'
}

export default function Analytics() {
  const [enabled, setEnabled] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const update = () => setEnabled(window.localStorage.getItem(consentKey) === 'granted')
    update()
    window.addEventListener('ascend-consent', update)
    return () => window.removeEventListener('ascend-consent', update)
  }, [])

  useEffect(() => {
    if (!enabled) return
    const sent = new Set<number>()
    const onClick = (event: MouseEvent) => {
      const target = (event.target as Element | null)?.closest('a,button')
      if (!target) return
      trackEvent(eventName(target), { link_url: target.getAttribute('href') || undefined, link_text: target.textContent?.trim().slice(0, 100) })
    }
    const onScroll = () => {
      const depth = Math.round(((window.scrollY + window.innerHeight) / document.documentElement.scrollHeight) * 100)
      ;[25, 50, 75, 90].forEach((threshold) => {
        if (depth >= threshold && !sent.has(threshold)) { sent.add(threshold); trackEvent('scroll_depth', { percent_scrolled: threshold }) }
      })
    }
    document.addEventListener('click', onClick, true)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => { document.removeEventListener('click', onClick, true); window.removeEventListener('scroll', onScroll) }
  }, [enabled])

  useEffect(() => {
    if (!enabled) return
    const pageview = () => trackEvent('page_view', {
      page_location: window.location.href,
      page_path: `${pathname}${window.location.search}`,
      page_title: document.title,
    })
    pageview()
    window.addEventListener('ascend-analytics-ready', pageview)
    return () => window.removeEventListener('ascend-analytics-ready', pageview)
  }, [enabled, pathname])

  if (!enabled) return null
  return <>
    {gtmId && <Script id="gtm" strategy="afterInteractive">{`document.documentElement.dataset.analyticsMode='gtm';window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('consent','default',{analytics_storage:'denied',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});gtag('consent','update',{analytics_storage:'granted'});window.dataLayer.push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=document.getElementsByTagName('script')[0],j=document.createElement('script');j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id=${gtmId}';f.parentNode.insertBefore(j,f);window.dispatchEvent(new Event('ascend-analytics-ready'));`}</Script>}
    {measurementId && !gtmId && <Script src={`https://www.googletagmanager.com/gtag/js?id=${measurementId}`} strategy="afterInteractive" onLoad={() => { document.documentElement.dataset.analyticsMode = 'ga4'; window.dataLayer = window.dataLayer || []; window.gtag = (...args) => window.dataLayer?.push(args); window.gtag('js', new Date()); window.gtag('consent', 'default', { analytics_storage: 'denied', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' }); window.gtag('consent', 'update', { analytics_storage: 'granted' }); window.gtag('config', measurementId, { anonymize_ip: true, send_page_view: false }); window.dispatchEvent(new Event('ascend-analytics-ready')) }} />}
    {clarityId && <Script id="clarity" strategy="afterInteractive">{`(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y)})(window,document,"clarity","script","${clarityId}");`}</Script>}
  </>
}
