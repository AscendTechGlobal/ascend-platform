import type { Metadata } from 'next'
import { setRequestLocale } from 'next-intl/server'
import ServicosContent from './_content'
import { services } from '@/data/services'
import { siteConfig } from '@/data/site'

type Props = {
  params: Promise<{ locale: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  const baseUrl = siteConfig.url
  const url = `${baseUrl}/${locale}/servicos`
  const copy = {
    'pt-BR': { title: 'Serviços de tecnologia para empresas | Ascend Tech Global', description: 'Automação de processos, software sob medida, IA aplicada, integrações e cibersegurança para empresas que precisam operar com mais controle.' },
    en: { title: 'Enterprise technology services | Ascend Tech Global', description: 'Process automation, custom software, applied AI, integrations and cybersecurity for companies that need more operational control.' },
    es: { title: 'Servicios de tecnología empresarial | Ascend Tech Global', description: 'Automatización de procesos, software a medida, IA aplicada, integraciones y ciberseguridad para empresas que buscan mayor control operativo.' },
  }[locale] ?? { title: 'Serviços de tecnologia para empresas | Ascend Tech Global', description: 'Automação de processos, software sob medida, IA aplicada, integrações e cibersegurança para empresas que precisam operar com mais controle.' }
  const { title, description } = copy

  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages: {
        'pt-BR': `${baseUrl}/pt-BR/servicos`,
        en: `${baseUrl}/en/servicos`,
        es: `${baseUrl}/es/servicos`,
        'x-default': `${baseUrl}/pt-BR/servicos`,
      },
    },
    openGraph: {
      title,
      description,
      url,
      siteName: 'Ascend Tech Global',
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

export default async function ServicosPage({
  params,
}: Props) {
  const { locale } = await params
  setRequestLocale(locale)
  const serviceListSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Serviços da Ascend Tech Global',
    itemListElement: services.filter((service) => service.published).map((service, index) => ({
      '@type': 'ListItem', position: index + 1,
      item: { '@type': 'Service', name: service.title, description: service.description, provider: { '@id': `${siteConfig.url}/#organization` } },
    })),
  }
  const faqByLocale = {
    en: [
      ['Which service is the best fit for my company right now?', 'We assess your processes, tools, data flow and priorities to recommend the solution with the highest business impact.'],
      ['Do you only build software, or do you also handle automation and AI?', 'We deliver custom systems, workflow automation, applied AI, API integrations and cybersecurity initiatives.'],
      ['Can you integrate with the systems we already use?', 'Yes. We can integrate ERPs, CRMs, internal tools and existing operational platforms when it supports the business.'],
    ],
    es: [
      ['¿Qué servicio tiene más sentido para mi empresa hoy?', 'Evaluamos procesos, herramientas, flujo de datos y prioridades para recomendar la solución de mayor impacto.'],
      ['¿Solo desarrollan software o también trabajan con automatización e IA?', 'Desarrollamos sistemas a medida, automatización, IA aplicada, integraciones por API y ciberseguridad.'],
      ['¿Pueden integrar las soluciones con los sistemas que ya usamos?', 'Sí. Podemos integrar ERPs, CRMs, herramientas internas y plataformas operativas existentes.'],
    ],
    'pt-BR': [
      ['Qual serviço faz mais sentido para a minha empresa hoje?', 'Avaliamos processos, ferramentas, fluxo de dados e prioridades para indicar a solução com maior potencial de impacto.'],
      ['Vocês atuam apenas com desenvolvimento ou também com automação e IA?', 'Desenvolvemos sistemas sob medida, automatizamos operações, aplicamos IA, conectamos plataformas via APIs e atuamos em segurança.'],
      ['É possível integrar as soluções com sistemas que já usamos hoje?', 'Sim. Integramos ERPs, CRMs, plataformas internas, ferramentas comerciais e fluxos já existentes quando faz sentido.'],
    ],
  } as const
  const faqSchema = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: (faqByLocale[locale as keyof typeof faqByLocale] ?? faqByLocale['pt-BR']).map(([name, text]) => ({ '@type': 'Question', name, acceptedAnswer: { '@type': 'Answer', text } })) }
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceListSchema) }} />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
    <ServicosContent />
  </>
}
