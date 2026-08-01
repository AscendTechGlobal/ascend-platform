'use client'

import { motion } from 'framer-motion'
import { ArrowRight, Sparkles, FolderKanban } from 'lucide-react'
import { Link } from '@/i18n/navigation'
import { projects } from '@/data/projects'
import { useLocale } from 'next-intl'

const copyByLocale = {
  'pt-BR': {
    eyebrow: 'Provas Práticas de Entrega',
    title: 'CASES & PROJETOS EM',
    titleHighlight: 'DESTAQUE',
    subtitle: 'Conheça alguns dos sistemas, plataformas e automações desenvolvidos pela Ascend Tech Global.',
    viewDetails: 'Ver Detalhes do Projeto',
    viewAll: 'Ver Portfólio Completo',
    clientLabel: 'Cliente',
  },
  en: {
    eyebrow: 'Proven Delivery Cases',
    title: 'FEATURED CASES &',
    titleHighlight: 'PROJECTS',
    subtitle: 'Discover some of the systems, platforms, and automations developed by Ascend Tech Global.',
    viewDetails: 'View Project Details',
    viewAll: 'View Full Portfolio',
    clientLabel: 'Client',
  },
  es: {
    eyebrow: 'Casos Probados de Entrega',
    title: 'CASOS Y PROYECTOS EN',
    titleHighlight: 'DESTACADO',
    subtitle: 'Conozca algunos de los sistemas, plataformas y automatizaciones desarrollados por Ascend Tech Global.',
    viewDetails: 'Ver Detalles del Proyecto',
    viewAll: 'Ver Portafolio Completo',
    clientLabel: 'Cliente',
  },
} as const

export default function HomePortfolio() {
  const locale = useLocale() as keyof typeof copyByLocale
  const copy = copyByLocale[locale] ?? copyByLocale['pt-BR']

  const featuredProjects = projects.filter((p) => p.published && p.featured).slice(0, 3)

  return (
    <section className="relative py-20 sm:py-24 overflow-hidden bg-[#0B0F14]">
      <div aria-hidden className="pointer-events-none absolute inset-0"
        style={{ background: 'radial-gradient(ellipse at 50% 20%, rgba(59,130,246,0.06) 0%, transparent 60%)' }} />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="mx-auto max-w-3xl text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-blue-500/20 bg-blue-500/10 text-blue-400 text-xs font-semibold uppercase tracking-wider mb-4">
            <Sparkles size={13} />
            <span>{copy.eyebrow}</span>
          </div>
          <h2 className="section-title text-[clamp(2rem,4vw,3rem)]">
            {copy.title} <span className="highlight">{copy.titleHighlight}</span>
          </h2>
          <p className="section-copy mt-4 text-base sm:text-lg max-w-2xl mx-auto">
            {copy.subtitle}
          </p>
        </motion.div>

        {/* Projects Cards Grid */}
        <div className="grid items-stretch gap-6 md:grid-cols-3">
          {featuredProjects.map((project, index) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="premium-panel group flex h-full flex-col rounded-[1.8rem] p-7 hover:border-blue-500/40 transition-all duration-300"
            >
              <div>
                {/* Header Badge */}
                <div className="flex items-center justify-between gap-2 mb-6">
                  {project.client && (
                    <span className="text-[11px] font-bold uppercase tracking-wider text-white/40 border border-white/10 px-2.5 py-1 rounded-md bg-white/[0.02]">
                      {copy.clientLabel}: {project.client}
                    </span>
                  )}
                  {project.featured && (
                    <span className="text-[10px] font-bold uppercase tracking-widest text-blue-400 bg-blue-500/10 border border-blue-500/30 px-2.5 py-0.5 rounded-full">
                      Destaque
                    </span>
                  )}
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-blue-400 transition-colors leading-snug">
                  {project.title}
                </h3>

                {/* Description */}
                <p className="text-sm text-gray-400 leading-relaxed mb-6">
                  {project.short_description}
                </p>

                {/* Tech Badges */}
                <div className="flex flex-wrap gap-1.5">
                  {project.technologies.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="text-[11px] font-semibold text-cyan-400/90 bg-cyan-500/10 border border-cyan-500/20 px-2.5 py-0.5 rounded-full"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

            </motion.article>
          ))}
        </div>

        {/* Bottom CTA to Full Portfolio */}
        <div className="mt-12 text-center">
          <Link
            href="/portfolio"
            className="btn-blue-outline inline-flex items-center gap-2 rounded-full px-8 py-3.5 text-sm font-semibold"
          >
            <FolderKanban size={16} />
            <span>{copy.viewAll}</span>
            <ArrowRight size={16} />
          </Link>
        </div>

      </div>
    </section>
  )
}
