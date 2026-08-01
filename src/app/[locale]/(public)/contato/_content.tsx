'use client'

import { useLocale, useTranslations } from 'next-intl'
import { motion } from 'framer-motion'
import { Link } from '@/i18n/navigation'
import {
  Mail,
  Phone,
  MapPin,
  MessageCircle,
  ChevronRight,
  Linkedin,
  Instagram,
  Github,
  ArrowRight,
  Sparkles,
  Bot,
  ShieldCheck,
  Code2,
} from 'lucide-react'
import { siteConfig } from '@/data/site'
import LeadQualificationForm from '@/components/lead/LeadQualificationForm'
import {
  formatWhatsAppLink,
  normalizeEmail,
  normalizeExternalUrl,
  normalizePhone,
} from '@/lib/utils'

const fadeUp = {
  hidden: { opacity: 0, y: 36 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65 } },
}

const slideLeft = {
  hidden: { opacity: 0, x: -40 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.65 } },
}

const slideRight = {
  hidden: { opacity: 0, x: 40 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.65, delay: 0.1 } },
}

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
}

const copyByLocale = {
  'pt-BR': {
    heroEyebrow: 'Fale Conosco',
    heroTitle: 'ENTRE EM',
    heroHighlight: 'CONTATO',
    heroDescription:
      'Nossa equipe está pronta para entender seus desafios e apresentar a melhor solução tecnológica para o seu negócio.',
    whatsappEyebrow: 'Atendimento Rápido',
    whatsappTitle: 'Falar pelo WhatsApp Agora',
    whatsappDescription:
      'Clique para iniciar uma conversa direta no WhatsApp. Respondemos rapidamente durante o horário comercial.',
    ctaButton: 'Iniciar Conversa no WhatsApp',
    infoTitle: 'Canais de Contato Direto',
    infoDescription:
      'Escolha o canal de sua preferência para tirar dúvidas, solicitar um orçamento ou agendar um diagnóstico técnico.',
    location: 'Localização',
    socialTitle: 'Redes Sociais',
    solutionsTitle: 'Soluções Especializadas',
    solutionsDescription: 'Oferecemos engenharia de software de ponta para impulsionar a eficiência do seu negócio:',
  },
  en: {
    heroEyebrow: 'Get In Touch',
    heroTitle: 'GET IN',
    heroHighlight: 'TOUCH',
    heroDescription:
      'Our team is ready to understand your challenges and present the best technology solution for your business.',
    whatsappEyebrow: 'Fast Support',
    whatsappTitle: 'Talk on WhatsApp Now',
    whatsappDescription:
      'Click to start a direct conversation on WhatsApp. We reply promptly during business hours.',
    ctaButton: 'Start Chat on WhatsApp',
    infoTitle: 'Direct Contact Channels',
    infoDescription:
      'Choose your preferred channel to ask questions, request a quote, or schedule a technical diagnosis.',
    location: 'Location',
    socialTitle: 'Social Media',
    solutionsTitle: 'Specialized Solutions',
    solutionsDescription: 'We provide state-of-the-art software engineering to boost your business efficiency:',
  },
  es: {
    heroEyebrow: 'Hable con Nosotros',
    heroTitle: 'PÓNGASE EN',
    heroHighlight: 'CONTACTO',
    heroDescription:
      'Nuestro equipo está listo para escuchar sus desafíos y presentar la mejor solución tecnológica para su negocio.',
    whatsappEyebrow: 'Atención Rápida',
    whatsappTitle: 'Hablar por WhatsApp Ahora',
    whatsappDescription:
      'Haga clic para iniciar una conversación directa por WhatsApp. Respondemos rápidamente durante horario comercial.',
    ctaButton: 'Iniciar Conversación en WhatsApp',
    infoTitle: 'Canales de Contacto Directo',
    infoDescription:
      'Elija el canal de su preferencia para hacer consultas, solicitar un presupuesto o agendar un diagnóstico técnico.',
    location: 'Ubicación',
    socialTitle: 'Redes Sociales',
    solutionsTitle: 'Soluciones Especializadas',
    solutionsDescription: 'Ofrecemos ingeniería de software avanzada para impulsar la eficiencia de su negocio:',
  },
} as const

export default function ContatoContent() {
  const locale = useLocale() as keyof typeof copyByLocale
  const t = useTranslations('contact')
  const copy = copyByLocale[locale] ?? copyByLocale['pt-BR']

  const email = normalizeEmail(siteConfig.email) || 'contato@ascendtechglobal.com'
  const phone = normalizePhone(siteConfig.phone)
  const whatsappNumber = normalizePhone(siteConfig.whatsappNumber)
  const whatsappHref = whatsappNumber ? formatWhatsAppLink(whatsappNumber, siteConfig.whatsappDefaultMessage) : ''

  const socialLinks = [
    { icon: Linkedin, label: 'LinkedIn', href: normalizeExternalUrl(siteConfig.socialLinks.linkedin) },
    { icon: Instagram, label: 'Instagram', href: normalizeExternalUrl(siteConfig.socialLinks.instagram) },
    { icon: Github, label: 'GitHub', href: normalizeExternalUrl(siteConfig.socialLinks.github) },
  ].filter((item): item is { icon: typeof Linkedin; label: string; href: string } => Boolean(item.href))

  const contactItems = [
    ...(whatsappNumber ? [{
      icon: MessageCircle,
      label: t('info.whatsapp'),
      value: t('info.whatsappLabel'),
      href: whatsappHref,
      highlight: true,
    }] : []),
    {
      icon: Mail,
      label: t('info.email'),
      value: email,
      href: `mailto:${email}`,
      highlight: false,
    },
    ...(phone ? [{
      icon: Phone,
      label: t('info.phone'),
      value: phone,
      href: `tel:${phone.replace(/\D/g, '')}`,
      highlight: false,
    }] : []),
    {
      icon: MapPin,
      label: copy.location,
      value: siteConfig.address,
      href: null,
      highlight: false,
    },
  ]

  const solutions = [
    { icon: Code2, title: 'Sistemas Sob Medida', desc: 'Plataformas web escaláveis, dashboards e softwares operacionais.' },
    { icon: Bot, title: 'Inteligência Artificial', desc: 'Chatbots inteligentes, automações de atendimento e análise preditiva.' },
    { icon: ShieldCheck, title: 'Cibersegurança & Auditoria', desc: 'Hardening de segurança, proteção de dados e mitigação de riscos.' },
  ]

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#030712' }}>

      {/* ── HERO ─────────────────────────────────────────── */}
      <section className="relative overflow-hidden pt-32 pb-16">
        <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-[60%]"
          style={{ background: 'radial-gradient(ellipse 70% 50% at 50% -5%, rgba(0,212,255,0.18) 0%, transparent 70%)' }} />
        <div className="stars pointer-events-none absolute inset-0" />
        <div className="grid-dots pointer-events-none absolute inset-0 opacity-30" />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.nav variants={fadeUp} initial="hidden" animate="visible"
            className="mb-8 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-widest text-white/40">
            <Link href="/" className="hover:text-white/70 transition-colors">{locale === 'en' ? 'Home' : locale === 'es' ? 'Inicio' : 'Início'}</Link>
            <ChevronRight size={12} />
            <span className="text-gradient">{locale === 'en' ? 'Contact' : locale === 'es' ? 'Contacto' : 'Contato'}</span>
          </motion.nav>

          <motion.div variants={stagger} initial="hidden" animate="visible" className="max-w-3xl">
            <motion.p variants={fadeUp} className="text-gradient mb-4 text-xs font-semibold uppercase tracking-[0.25em]">
              {copy.heroEyebrow}
            </motion.p>
            <motion.h1 variants={fadeUp} className="section-title mb-6">
              {copy.heroTitle} <span className="highlight">{copy.heroHighlight}</span>
            </motion.h1>
            <motion.p variants={fadeUp} className="max-w-2xl text-base leading-relaxed text-white/60">
              {copy.heroDescription}
            </motion.p>
          </motion.div>
        </div>

        <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-20"
          style={{ background: 'linear-gradient(to bottom, transparent, #030712)' }} />
      </section>

      {/* ── MAIN CONVERSION SECTION ──────────────────────────────────── */}
      <section className="relative py-12" style={{ backgroundColor: '#030712' }}>
        <div aria-hidden className="pointer-events-none absolute inset-0"
          style={{ background: 'radial-gradient(ellipse at 30% 50%, rgba(0,212,255,0.05) 0%, transparent 55%)' }} />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <LeadQualificationForm />
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-start">

            {/* ── LEFT: WHATSAPP CARD & SOLUTIONS ─────────────────────────── */}
            <motion.div variants={slideLeft} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-80px' }} className="space-y-8">
              
              {/* WhatsApp Highlight Box */}
              {whatsappNumber && <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col sm:flex-row items-start sm:items-center gap-6 rounded-2xl p-8 transition-all duration-300 block"
                style={{
                  background: 'linear-gradient(135deg, rgba(37,211,102,0.12) 0%, rgba(37,211,102,0.04) 100%)',
                  border: '1px solid rgba(37,211,102,0.35)',
                  boxShadow: '0 0 40px rgba(37,211,102,0.1)',
                }}
              >
                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full"
                  style={{ background: 'rgba(37,211,102,0.2)', border: '1px solid rgba(37,211,102,0.4)', boxShadow: '0 0 24px rgba(37,211,102,0.25)' }}>
                  <MessageCircle size={32} color="#25d366" strokeWidth={2} />
                </div>

                <div className="flex-1">
                  <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-widest mb-2"
                    style={{ background: 'rgba(37,211,102,0.15)', color: '#25d366', border: '1px solid rgba(37,211,102,0.3)' }}>
                    <Sparkles size={12} />
                    {copy.whatsappEyebrow}
                  </div>
                  <h3 className="text-xl font-extrabold text-white group-hover:text-[#25d366] transition-colors">
                    {copy.whatsappTitle}
                  </h3>
                  <p className="mt-2 text-xs text-gray-300 leading-relaxed">
                    {copy.whatsappDescription}
                  </p>
                  <div className="mt-5 inline-flex items-center gap-2 rounded-xl px-5 py-3 text-xs font-bold text-black transition-all group-hover:scale-105"
                    style={{ background: '#25d366', boxShadow: '0 4px 20px rgba(37,211,102,0.4)' }}>
                    {copy.ctaButton}
                    <ArrowRight size={16} />
                  </div>
                </div>
              </a>}

              {/* Solutions Grid */}
              <div className="glow-card rounded-2xl p-8">
                <h3 className="text-sm font-extrabold uppercase tracking-wide text-white mb-2">{copy.solutionsTitle}</h3>
                <p className="text-xs text-gray-400 mb-6 leading-relaxed">{copy.solutionsDescription}</p>

                <div className="space-y-4">
                  {solutions.map((item, i) => (
                    <div key={i} className="flex items-start gap-4 p-3.5 rounded-xl border border-white/5 bg-white/[0.02]">
                      <div className="p-2.5 rounded-lg border border-cyan-500/20 bg-cyan-500/10 text-cyan-400 shrink-0">
                        <item.icon size={18} />
                      </div>
                      <div>
                        <h4 className="text-xs font-bold text-white">{item.title}</h4>
                        <p className="text-[11px] text-gray-400 mt-0.5">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </motion.div>

            {/* ── RIGHT: Direct Contact Channels ─────────────────────────────── */}
            <motion.div variants={slideRight} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-80px' }}>
              <div className="glow-card rounded-2xl p-8">
                <h2 className="mb-2 text-base font-extrabold uppercase tracking-wide text-white">{copy.infoTitle}</h2>
                <p className="mb-8 text-xs text-gray-400 leading-relaxed">{copy.infoDescription}</p>

                <div className="space-y-4 mb-8">
                  {contactItems.map((item) => (
                    <div
                      key={item.label}
                      className={[
                        'flex items-center gap-4 rounded-xl p-4 border transition-all duration-200',
                        item.highlight
                          ? 'border-emerald-500/30 bg-emerald-500/5 hover:border-emerald-500/50'
                          : 'border-white/8 bg-white/[0.02] hover:border-white/16',
                      ].join(' ')}
                    >
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-cyan-400">
                        <item.icon size={20} />
                      </div>

                      <div className="min-w-0 flex-1">
                        <p className="text-[10px] font-semibold uppercase tracking-widest text-white/40">{item.label}</p>
                        {item.href ? (
                          <a
                            href={item.href}
                            target={item.href.startsWith('http') ? '_blank' : undefined}
                            rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                            className="truncate text-sm font-bold text-white hover:text-cyan-400 transition-colors block mt-0.5"
                          >
                            {item.value}
                          </a>
                        ) : (
                          <p className="truncate text-sm font-bold text-white mt-0.5">{item.value}</p>
                        )}
                      </div>

                      {item.href && (
                        <ArrowRight size={16} className="text-white/30 shrink-0" />
                      )}
                    </div>
                  ))}
                </div>

                {/* Social Media Links */}
                {socialLinks.length > 0 && (
                  <div className="border-t border-white/8 pt-6">
                    <p className="mb-4 text-[10px] font-bold uppercase tracking-widest text-white/40">{copy.socialTitle}</p>
                    <div className="flex flex-wrap gap-3">
                      {socialLinks.map((item) => (
                        <a
                          key={item.label}
                          href={item.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-2.5 text-xs font-semibold text-white/70 hover:border-cyan-400/40 hover:bg-cyan-400/10 hover:text-white transition-all"
                        >
                          <item.icon size={16} />
                          <span>{item.label}</span>
                        </a>
                      ))}
                    </div>
                  </div>
                )}

              </div>
            </motion.div>

          </div>
        </div>
      </section>

    </div>
  )
}
