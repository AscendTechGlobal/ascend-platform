'use client'

import { motion } from 'framer-motion'
import { ArrowRight, CheckCircle2, MessageCircle, ShieldCheck, Sparkles } from 'lucide-react'
import { Link } from '@/i18n/navigation'
import { useTranslations } from '@/lib/i18n'
import { siteConfig } from '@/data/site'
import { formatWhatsAppLink, normalizePhone } from '@/lib/utils'

export default function Hero() {
  const t = useTranslations('hero')
  const whatsappNumber = normalizePhone(siteConfig.whatsappNumber)
  const whatsappHref = whatsappNumber ? formatWhatsAppLink(whatsappNumber, siteConfig.whatsappDefaultMessage) : ''

  return (
    <section className="relative overflow-hidden bg-[#0B0F14] min-h-[100dvh] flex items-center pt-24 pb-16 sm:pt-28">
      {/* Absolute Video Background */}
      <div className="absolute inset-0 w-full h-full pointer-events-none select-none z-0">
        <div className="absolute inset-x-0 bottom-0 h-[40vh] bg-gradient-to-t from-[#0B0F14] via-[#0B0F14]/70 to-transparent z-10" />
        <div className="absolute inset-0 bg-black/40 z-10" />
        <video
          src="/videos/hero.mp4" 
          autoPlay 
          loop 
          muted 
          playsInline 
          preload="metadata"
          aria-hidden="true"
          className="w-full h-full object-cover sm:object-[80%_center] lg:object-right opacity-90"
        />
      </div>

      <div className="mx-auto w-full max-w-7xl px-6 lg:px-8 relative z-20">
        <div className="max-w-3xl flex flex-col items-start text-left">
          
          {/* Eyebrows & Solution Badges */}
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex flex-wrap items-center gap-2 mb-8"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/10 bg-white/5 backdrop-blur-md">
              <span className="w-2 h-2 rounded-full bg-[#3B82F6] animate-pulse" />
              <span className="text-xs sm:text-sm font-medium tracking-wide text-white/80">
                Ascend Tech Global | {t('badge')}
              </span>
            </div>

            <a
              href={siteConfig.sentinelUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 text-emerald-400 text-xs font-semibold hover:bg-emerald-500/20 transition-colors"
            >
              <ShieldCheck size={13} />
              <span>Ascend Sentinel</span>
            </a>

            <a
              href={siteConfig.aiUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-cyan-500/30 bg-cyan-500/10 text-cyan-400 text-xs font-semibold"
            >
              <Sparkles size={13} />
              <span>Ascend AI</span>
            </a>
          </motion.div>

          {/* Headline */}
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-[clamp(2.5rem,5.5vw,3.75rem)] font-bold leading-[1.08] tracking-tight text-white mb-6"
          >
            {t('title')}{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-[#3B82F6] to-cyan-400">
              {t('titleHighlight')}
            </span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-lg sm:text-[1.25rem] leading-relaxed text-[#B0B7C3] max-w-2xl mb-10 font-normal"
          >
            {t('subtitle')}
          </motion.p>

          {/* CTAs */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto mb-14"
          >
            {whatsappNumber ? <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex justify-center items-center gap-2.5 bg-[#25d366] hover:bg-emerald-600 text-black font-extrabold rounded-xl px-8 py-4 transition-all duration-200 text-[0.95rem] shadow-[0_4px_24px_rgba(37,211,102,0.35)] hover:shadow-[0_6px_30px_rgba(37,211,102,0.5)]"
            >
              <MessageCircle className="w-5 h-5 fill-black text-black" />
              <span>{t('cta')}</span>
              <ArrowRight className="w-4 h-4" />
            </a> : <Link
              href="/contato"
              className="w-full sm:w-auto inline-flex justify-center items-center gap-2.5 bg-[#3B82F6] hover:bg-blue-600 text-white font-extrabold rounded-xl px-8 py-4 transition-all duration-200 text-[0.95rem] shadow-[0_4px_24px_rgba(59,130,246,0.35)]"
            >
              <span>{t('cta')}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>}
          </motion.div>

          {/* Trust Bullets */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 w-full max-w-3xl pt-8 border-t border-white/10"
          >
            {[
              t('bullet1'),
              t('bullet2'),
              t('bullet3'),
            ].map((bullet, idx) => (
              <div key={idx} className="flex items-center gap-2.5">
                <div className="flex items-center justify-center w-6 h-6 rounded-full bg-[#3B82F6]/20 text-[#3B82F6] shrink-0">
                  <CheckCircle2 className="w-4 h-4" />
                </div>
                <span className="text-xs sm:text-sm font-medium text-[#B0B7C3] tracking-wide">{bullet}</span>
              </div>
            ))}
          </motion.div>

        </div>
      </div>
    </section>
  )
}
