'use client'

import { useSyncExternalStore } from 'react'

const CONSENT_KEY = 'ascend-analytics-consent'

function subscribeToConsent(callback: () => void) {
  window.addEventListener('ascend-consent', callback)
  return () => window.removeEventListener('ascend-consent', callback)
}

function shouldShowBanner() {
  const savedChoice = window.localStorage.getItem(CONSENT_KEY)
  return savedChoice !== 'granted' && savedChoice !== 'denied'
}

export default function CookieConsent() {
  const visible = useSyncExternalStore(subscribeToConsent, shouldShowBanner, () => false)

  const save = (value: 'granted' | 'denied') => {
    window.localStorage.setItem(CONSENT_KEY, value)
    window.dispatchEvent(new CustomEvent('ascend-consent', { detail: value }))
  }

  if (!visible) return null

  return (
    <aside className="fixed bottom-4 right-4 z-[70] w-[calc(100%-2rem)] max-w-[360px] rounded-2xl border border-white/15 bg-slate-950/95 p-3.5 shadow-2xl backdrop-blur" aria-label="Preferências de cookies">
      <p className="text-sm font-semibold text-white">Sua privacidade importa</p>
      <p className="mt-0.5 text-sm leading-5 text-white/70">Usamos métricas opcionais para melhorar o site. Você pode recusar sem perder o acesso.</p>
      <div className="mt-3 flex flex-wrap gap-2">
        <button type="button" onClick={() => save('granted')} className="btn-blue min-h-10 rounded-xl px-3.5 py-2 text-sm">Aceitar métricas</button>
        <button type="button" onClick={() => save('denied')} className="btn-blue-outline min-h-10 rounded-xl px-3.5 py-2 text-sm">Recusar</button>
      </div>
    </aside>
  )
}
