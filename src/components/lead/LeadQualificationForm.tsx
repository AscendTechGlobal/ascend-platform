'use client'

import { FormEvent, useRef, useState } from 'react'
import { ArrowRight, CheckCircle2, Mail, MessageCircle } from 'lucide-react'
import { siteConfig } from '@/data/site'
import { formatWhatsAppLink, normalizePhone } from '@/lib/utils'
import { formatLeadBriefing, type LeadBriefing } from '@/lib/lead-briefing'
import { trackEvent } from '@/lib/analytics'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'

const services = ['Automação de processos', 'Software sob medida', 'IA aplicada', 'Integrações', 'Cibersegurança', 'Outro']
const emailSubject = 'Solicitação de Diagnóstico Inicial'

export default function LeadQualificationForm() {
  const [service, setService] = useState(services[0])
  const [briefing, setBriefing] = useState<string | null>(null)
  const continueButtonRef = useRef<HTMLButtonElement>(null)
  const whatsappNumber = normalizePhone(siteConfig.whatsappNumber)

  function closeDialog() {
    setBriefing(null)
    requestAnimationFrame(() => continueButtonRef.current?.focus())
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const lead: LeadBriefing = {
      name: String(form.get('name') || ''),
      email: String(form.get('email') || ''),
      company: String(form.get('company') || ''),
      service,
      challenge: String(form.get('challenge') || ''),
    }

    setBriefing(formatLeadBriefing(lead))
    trackEvent('generate_lead', { lead_type: 'diagnostic_request', service_interest: service })
  }

  function openWhatsApp() {
    if (!briefing || !whatsappNumber) return
    window.open(formatWhatsAppLink(whatsappNumber, briefing), '_blank', 'noopener,noreferrer')
    trackEvent('lead_contact_method', { method: 'whatsapp' })
    closeDialog()
  }

  function openEmail() {
    if (!briefing) return
    const subject = encodeURIComponent(emailSubject)
    const body = encodeURIComponent(briefing)
    window.location.href = `mailto:${siteConfig.email}?subject=${subject}&body=${body}`
    trackEvent('lead_contact_method', { method: 'email' })
    closeDialog()
  }

  return (
    <section className="mb-12 rounded-2xl border border-blue-400/20 bg-blue-400/[0.05] p-6 sm:p-8">
      <div className="grid gap-8 lg:grid-cols-[.85fr_1.15fr] lg:items-center">
        <div>
          <p className="text-gradient text-xs font-semibold uppercase tracking-[.2em]">Diagnóstico inicial</p>
          <h2 className="mt-3 text-2xl font-bold text-white">Conte o contexto. Nós ajudamos a priorizar o próximo passo.</h2>
          <p className="mt-3 text-sm leading-relaxed text-white/65">Envie um briefing objetivo para receber uma conversa técnica mais produtiva. Seus dados serão usados apenas para responder a esta solicitação.</p>
          <div className="mt-5 flex items-center gap-2 text-sm text-white/75"><CheckCircle2 className="h-4 w-4 text-blue-400" /> Sem compromisso e sem listas de e-mail.</div>
        </div>
        <form onSubmit={submit} className="grid gap-3">
          <div className="grid gap-3 sm:grid-cols-2">
            <label className="text-sm text-white/80">Nome<input required name="name" autoComplete="name" className="premium-input mt-1 px-3 py-2.5 text-sm" /></label>
            <label className="text-sm text-white/80">E-mail corporativo<input required type="email" name="email" autoComplete="email" className="premium-input mt-1 px-3 py-2.5 text-sm" /></label>
          </div>
          <label className="text-sm text-white/80">Empresa<input required name="company" autoComplete="organization" className="premium-input mt-1 px-3 py-2.5 text-sm" /></label>
          <label className="text-sm text-white/80">Prioridade<select value={service} onChange={(event) => setService(event.target.value)} className="premium-select mt-1 px-3 py-2.5 text-sm">{services.map((item) => <option key={item}>{item}</option>)}</select></label>
          <label className="text-sm text-white/80">O que precisa resolver?<textarea required name="challenge" rows={3} className="premium-textarea mt-1 px-3 py-2.5 text-sm" /></label>
          <button ref={continueButtonRef} type="submit" className="btn-blue mt-1 rounded-xl px-5 py-3 text-sm">Escolher forma de envio <ArrowRight className="h-4 w-4" /></button>
        </form>
      </div>

      <Dialog open={Boolean(briefing)} onOpenChange={(open) => { if (!open) closeDialog() }}>
        <DialogContent className="max-w-[calc(100%-2rem)] gap-6 border border-white/15 bg-[rgba(8,12,24,0.94)] p-6 text-white shadow-[0_24px_80px_rgba(2,6,23,0.72)] backdrop-blur-2xl sm:max-w-xl sm:p-8">
          <DialogHeader className="pr-8">
            <DialogTitle className="text-xl font-bold tracking-tight text-white">Como deseja enviar seu briefing?</DialogTitle>
            <DialogDescription className="text-sm leading-relaxed text-white/65">Escolha o canal de contato mais conveniente.</DialogDescription>
          </DialogHeader>
          <div className="grid gap-3 sm:grid-cols-2">
            <button type="button" onClick={openWhatsApp} disabled={!whatsappNumber} className="group relative min-h-40 rounded-2xl border border-emerald-400/35 bg-emerald-400/[0.08] p-5 text-left transition-colors duration-200 hover:bg-emerald-400/[0.13] disabled:cursor-not-allowed disabled:opacity-45">
              <span className="absolute right-4 top-4 rounded-full border border-emerald-300/25 bg-emerald-300/10 px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-emerald-200">Recomendado</span>
              <MessageCircle className="h-6 w-6 text-emerald-300" />
              <span className="mt-5 block text-base font-bold text-white">WhatsApp</span>
              <span className="mt-1 block text-sm leading-relaxed text-white/65">Recomendado para uma resposta mais rápida.</span>
              {!whatsappNumber && <span className="mt-3 block text-xs text-white/50">Canal indisponível no momento.</span>}
            </button>
            <button type="button" onClick={openEmail} className="min-h-40 rounded-2xl border border-white/12 bg-white/[0.04] p-5 text-left transition-colors duration-200 hover:bg-white/[0.08]">
              <Mail className="h-6 w-6 text-blue-300" />
              <span className="mt-5 block text-base font-bold text-white">E-mail</span>
              <span className="mt-1 block text-sm leading-relaxed text-white/65">Abrir seu cliente de e-mail com o briefing preenchido.</span>
            </button>
          </div>
        </DialogContent>
      </Dialog>
    </section>
  )
}
