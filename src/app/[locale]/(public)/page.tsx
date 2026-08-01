import type { Metadata } from 'next'
import { setRequestLocale } from 'next-intl/server'
import Hero from '@/components/sections/Hero'
import PainPoints from '@/components/sections/PainPoints'
import Services from '@/components/sections/Services'
import HomePortfolio from '@/components/sections/HomePortfolio'
import SystemsVisual from '@/components/sections/SystemsVisual'
import ProcessSteps from '@/components/sections/ProcessSteps'
import Authority from '@/components/sections/Authority'
import Audience from '@/components/sections/Audience'
import FinalCta from '@/components/sections/FinalCta'
import { services } from '@/data/services'
import { siteConfig } from '@/data/site'

type Props = {
  params: Promise<{ locale: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  const baseUrl = siteConfig.url
  const url = `${baseUrl}/${locale}`

  const titles: Record<string, string> = {
    'pt-BR': 'Ascend Tech Global | Engenharia de Software, Cibersegurança & IA',
    en: 'Ascend Tech Global | Software Engineering, Cybersecurity & AI',
    es: 'Ascend Tech Global | Ingeniería de Software, Ciberseguridad e IA',
  }
  const descriptions: Record<string, string> = {
    'pt-BR':
      'Engenharia de software sob medida, cibersegurança avançada e inteligência artificial para empresas que buscam eficiência, proteção e alta performance.',
    en: 'Custom software engineering, advanced cybersecurity, and artificial intelligence for companies seeking efficiency, security, and high performance.',
    es: 'Ingeniería de software a medida, ciberseguridad avanzada e inteligencia artificial para empresas que buscan eficiencia, protección y alto rendimiento.',
  }

  const title = titles[locale] ?? titles['pt-BR']
  const description = descriptions[locale] ?? descriptions['pt-BR']

  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages: {
        'pt-BR': `${baseUrl}/pt-BR`,
        en: `${baseUrl}/en`,
        es: `${baseUrl}/es`,
        'x-default': `${baseUrl}/pt-BR`,
      },
    },
    openGraph: {
      title,
      description,
      url,
      siteName: siteConfig.name,
      locale,
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
    },
  }
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  setRequestLocale(locale)

  const organizationSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${siteConfig.url}/#organization`,
    name: siteConfig.name,
    url: siteConfig.url,
    logo: `${siteConfig.url}/file_000.png`,
    description:
      'Engenharia de software sob medida, cibersegurança avançada e inteligência artificial para empresas.',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Porto Alegre',
      addressRegion: 'RS',
      addressCountry: 'BR',
    },
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'sales',
      availableLanguage: ['Portuguese', 'English', 'Spanish'],
    },
    sameAs: [
      siteConfig.socialLinks.linkedin,
      siteConfig.socialLinks.instagram,
    ].filter(Boolean),
  }

  const professionalServiceSchema = {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    '@id': `${siteConfig.url}/#service`,
    name: siteConfig.name,
    url: siteConfig.url,
    image: `${siteConfig.url}/file_000.png`,
    telephone: siteConfig.phone,
    email: siteConfig.email,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Porto Alegre',
      addressRegion: 'RS',
      addressCountry: 'BR',
    },
    areaServed: ['Brasil', 'Global'],
    parentOrganization: {
      '@id': `${siteConfig.url}/#organization`,
    },
  }

  const websiteSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${siteConfig.url}/#website`,
    name: siteConfig.name,
    url: siteConfig.url,
    publisher: {
      '@id': `${siteConfig.url}/#organization`,
    },
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(professionalServiceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
      <section id="hero">
        <Hero />
      </section>

      <section id="pain-points">
        <PainPoints />
      </section>

      <section id="services">
        <Services services={services} />
      </section>

      <section id="portfolio-cases">
        <HomePortfolio />
      </section>

      <section id="systems-visual">
        <SystemsVisual />
      </section>

      <section id="process-steps">
        <ProcessSteps />
      </section>

      <section id="authority">
        <Authority />
      </section>

      <section id="audience">
        <Audience />
      </section>

      <section id="final-cta">
        <FinalCta />
      </section>
    </>
  )
}
