'use client'

import { Check, Copy, Linkedin } from 'lucide-react'
import { useState } from 'react'

export default function ShareButtons({ title }: { title: string }) {
  const [copied, setCopied] = useState(false)
  async function copy() { await navigator.clipboard.writeText(window.location.href); setCopied(true); window.setTimeout(() => setCopied(false), 1600) }
  function shareOnLinkedIn() { window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(window.location.href)}`, '_blank', 'noopener,noreferrer') }
  return <div className="flex items-center gap-2"><span className="mr-1 text-xs text-white/42">Compartilhar</span><button onClick={shareOnLinkedIn} aria-label={`Compartilhar ${title} no LinkedIn`} className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-white/62 transition-[color,background-color,border-color] duration-200 hover:border-white/20 hover:bg-white/[0.07] hover:text-white"><Linkedin className="h-4 w-4" /></button><button onClick={copy} aria-label="Copiar link do artigo" className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-white/62 transition-[color,background-color,border-color] duration-200 hover:border-white/20 hover:bg-white/[0.07] hover:text-white">{copied ? <Check className="h-4 w-4 text-blue-200" /> : <Copy className="h-4 w-4" />}</button></div>
}
