import type { Metadata } from 'next'
import { siteConfig } from '@/data/site'

const baseUrl = siteConfig.url

export function buildBlogArchiveMetadata({ locale, type, value }: { locale: string; type?: 'category' | 'tag'; value?: string }): Metadata {
  const suffix = value ? `: ${value}` : ''
  const title = `Insights${suffix}`
  const description = value ? `Conteúdos da Ascend Tech Global sobre ${value}.` : 'Perspectivas da Ascend Tech Global sobre engenharia, cloud e transformação digital.'
  const path = type && value ? `/blog/${type}/${encodeURIComponent(value.toLowerCase())}` : '/blog'
  const url = `${baseUrl}/${locale}${path}`
  return { title, description, alternates: { canonical: url }, openGraph: { type: 'website', title, description, url, siteName: siteConfig.name }, twitter: { card: 'summary_large_image', title, description } }
}
