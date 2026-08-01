'use client'

import { Link } from '@/i18n/navigation'
import Image from 'next/image'
import { motion } from 'framer-motion'
import {
  Mail,
  Phone,
  Linkedin,
  Instagram,
  Github,
  MessageCircle,
  ExternalLink,
  ShieldCheck,
  Sparkles,
} from 'lucide-react'
import { useTranslations } from '@/lib/i18n'
import BrandWordmark from '@/components/layout/BrandWordmark'
import { siteConfig } from '@/data/site'
import {
  formatWhatsAppLink,
  normalizeEmail,
  normalizeExternalUrl,
  normalizePhone,
} from '@/lib/utils'

type SocialItem = {
  icon: typeof Linkedin
  label: string
  href: string
}

function getMailtoHref(email: string) {
  return `mailto:${email}`
}

function getPhoneHref(phone: string) {
  return `tel:${phone.replace(/\D/g, '')}`
}

function FooterColumn({
  title,
  children,
}: {
  title: string
  children: React.ReactNode
}) {
  return (
    <div className="flex flex-col gap-4">
      <h3 className="text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-white/42">
        {title}
      </h3>
      {children}
    </div>
  )
}

function FooterLink({
  href,
  children,
  external,
}: {
  href: string
  children: React.ReactNode
  external?: boolean
}) {
  const classes = 'text-sm text-white/58 transition-colors duration-200 hover:text-white inline-flex items-center gap-1.5'

  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
        {children}
      </a>
    )
  }

  return (
    <Link href={href} className={classes}>
      {children}
    </Link>
  )
}

function WhatsAppFAB({ ariaLabel, href }: { ariaLabel: string; href: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={ariaLabel}
      className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full border border-white/14 bg-[linear-gradient(135deg,#3B82F6_0%,#2563eb_55%,#b45309_100%)] text-white shadow-[0_18px_36px_rgba(88,28,135,0.34)] transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_22px_46px_rgba(88,28,135,0.42)]"
    >
      <MessageCircle className="h-6 w-6" />
    </a>
  )
}

export function Footer() {
  const t = useTranslations('footer')
  const email = normalizeEmail(siteConfig.email) || 'contato@ascendtechglobal.com'
  const phone = normalizePhone(siteConfig.phone)
  const whatsappNumber = normalizePhone(siteConfig.whatsappNumber)
  const whatsappHref = whatsappNumber ? formatWhatsAppLink(whatsappNumber, siteConfig.whatsappDefaultMessage) : ''
  const social = siteConfig.socialLinks

  const contato = [
    {
      icon: Mail,
      label: email,
      href: getMailtoHref(email),
    },
    ...(phone ? [{
      icon: Phone,
      label: phone,
      href: getPhoneHref(phone),
    }] : []),
    ...(whatsappNumber ? [{
      icon: MessageCircle,
      label: 'WhatsApp',
      href: whatsappHref,
      whatsapp: true,
    }] : []),
  ]

  const redes = [
    {
      icon: Linkedin,
      label: 'LinkedIn',
      href: normalizeExternalUrl(social.linkedin),
    },
    {
      icon: Instagram,
      label: 'Instagram',
      href: normalizeExternalUrl(social.instagram),
    },
    {
      icon: Github,
      label: 'GitHub',
      href: normalizeExternalUrl(social.github),
    },
  ].filter((item): item is SocialItem => Boolean(item.href))

  const empresa = [
    { label: t('links.about'), href: '/sobre', external: false },
    { label: t('links.services'), href: '/servicos', external: false },
    { label: t('links.blog'), href: '/blog', external: false },
  ]

  const servicos = [
    { label: t('serviceLinks.consulting'), href: '/servicos#automation' },
    { label: t('serviceLinks.software'), href: '/servicos#systems' },
    { label: t('serviceLinks.cyber'), href: '/servicos#cybersecurity' },
    { label: t('serviceLinks.cloud'), href: '/servicos#integrations' },
  ]

  return (
    <>
      {whatsappNumber && <WhatsAppFAB ariaLabel={t('whatsappAria')} href={whatsappHref} />}

      <footer className="relative bg-[#0B0F14] overflow-hidden pb-6 pt-10 text-white">

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-6">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45 }}
              className="mb-12 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between"
            >
              <div>
                <Link href="/" className="inline-flex items-center gap-4 select-none">
                  <Image src="/file_000.png" alt="Ascend Tech Global" width={128} height={160} className="h-16 w-auto object-contain" />
                  <BrandWordmark className="text-2xl" />
                </Link>

                <p className="mt-4 max-w-md text-sm leading-7 text-white/58">
                  {t('tagline')}
                </p>
              </div>

              <div className="rounded-[1.4rem] border border-white/10 bg-white/[0.04] px-5 py-4">
                <p className="text-[0.68rem] uppercase tracking-[0.24em] text-white/42">
                  Digital Partner
                </p>
                <p className="mt-2 text-sm text-white/78">
                  Premium delivery for global-ready technology products.
                </p>
              </div>
            </motion.div>

            <section className="mb-10 border-t border-white/8 pt-8" aria-labelledby="platforms-title">
              <h3 id="platforms-title" className="text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-white/42">
                Nossas Plataformas
              </h3>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <a href={siteConfig.sentinelUrl} target="_blank" rel="noopener noreferrer" className="group flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3.5 transition-colors duration-200 hover:border-white/18 hover:bg-white/[0.06]">
                  <span className="flex items-center gap-3"><span className="flex h-9 w-9 items-center justify-center rounded-xl border border-emerald-500/25 bg-emerald-500/10 text-emerald-300"><ShieldCheck className="h-4 w-4" /></span><span className="text-sm font-medium text-white/82">Ascend Sentinel</span></span>
                  <ExternalLink className="h-4 w-4 text-white/38 transition-colors group-hover:text-white/70" />
                </a>
                <a href={siteConfig.aiUrl} target="_blank" rel="noopener noreferrer" className="group flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3.5 transition-colors duration-200 hover:border-white/18 hover:bg-white/[0.06]">
                  <span className="flex items-center gap-3"><span className="flex h-9 w-9 items-center justify-center rounded-xl border border-cyan-500/25 bg-cyan-500/10 text-cyan-300"><Sparkles className="h-4 w-4" /></span><span className="text-sm font-medium text-white/82">Ascend AI</span></span>
                  <ExternalLink className="h-4 w-4 text-white/38 transition-colors group-hover:text-white/70" />
                </a>
              </div>
            </section>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: 0.08 }}
              className="grid gap-10 border-t border-white/8 pt-10 sm:grid-cols-2 lg:grid-cols-4"
            >
              <FooterColumn title={t('company')}>
                <ul className="flex flex-col gap-3">
                  {empresa.map((item) => (
                    <li key={item.href}>
                      <FooterLink href={item.href} external={item.external}>
                        <span>{item.label}</span>
                        {item.external && <ExternalLink size={12} className="opacity-70" />}
                      </FooterLink>
                    </li>
                  ))}
                </ul>
              </FooterColumn>

              <FooterColumn title={t('services')}>
                <ul className="flex flex-col gap-3">
                  {servicos.map((item) => (
                    <li key={item.href}>
                      <FooterLink href={item.href}>{item.label}</FooterLink>
                    </li>
                  ))}
                </ul>
              </FooterColumn>

              <FooterColumn title={t('contact')}>
                <ul className="flex flex-col gap-3">
                  {contato.map((item) => (
                    <li key={item.label}>
                      <a
                        href={item.href}
                        target={item.whatsapp ? '_blank' : undefined}
                        rel={item.whatsapp ? 'noopener noreferrer' : undefined}
                        className="relative z-10 flex items-center gap-3 text-sm text-white/58 transition-colors duration-200 hover:text-white"
                      >
                        <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-white/70">
                          <item.icon className="h-4 w-4" />
                        </span>
                        <span>{item.label}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </FooterColumn>

              <FooterColumn title={t('social')}>
                <ul className="flex flex-col gap-3">
                  {redes.map((item) => (
                    <li key={item.label}>
                      <FooterLink href={item.href} external>
                        <span className="flex items-center gap-3">
                          <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-white/70">
                            <item.icon className="h-4 w-4" />
                          </span>
                          <span>{item.label}</span>
                        </span>
                      </FooterLink>
                    </li>
                  ))}
                </ul>
              </FooterColumn>
            </motion.div>

            <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/8 pt-6 text-center sm:flex-row sm:text-left">
              <p className="text-xs text-white/34">
                {siteConfig.footerText}
              </p>
              <p className="text-xs text-white/34">
                {t('madeBy')} <span className="font-medium text-white/62">{t('madeByHighlight')}</span>
              </p>
            </div>
            <div className="mt-3 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-[11px] text-white/34 sm:justify-start">
              <span>CNPJ: {siteConfig.cnpj}</span>
              <span aria-hidden>•</span>
              <span>Política de Privacidade</span>
              <span aria-hidden>•</span>
              <span>Política de Cookies</span>
              <span aria-hidden>•</span>
              <span>LGPD</span>
              <span aria-hidden>•</span>
              <span>Termos de Uso</span>
            </div>
        </div>
      </footer>
    </>
  )
}

export default Footer
