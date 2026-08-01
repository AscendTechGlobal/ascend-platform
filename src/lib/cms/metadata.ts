import type { Metadata } from 'next'
import { siteConfig } from '@/data/site'
import type { CmsArticle } from './types'

export function getArticleMetadata(article: CmsArticle, locale: string): Metadata {
  const fallbackUrl = `${siteConfig.url}/${locale}/blog/${article.slug}`
  const requestedCanonical = article.seo.canonicalUrl
  const canonical = requestedCanonical && new URL(requestedCanonical, siteConfig.url).hostname === new URL(siteConfig.url).hostname
    ? new URL(requestedCanonical, siteConfig.url).toString()
    : fallbackUrl
  const title = article.seo.title
  const description = article.seo.description
  return { title, description, alternates: { canonical, languages: { 'pt-BR': `${siteConfig.url}/pt-BR/blog/${article.slug}`, en: `${siteConfig.url}/en/blog/${article.slug}`, es: `${siteConfig.url}/es/blog/${article.slug}`, 'x-default': `${siteConfig.url}/pt-BR/blog/${article.slug}` } }, openGraph: { type: 'article', title: article.seo.ogTitle || title, description: article.seo.ogDescription || description, url: canonical, siteName: siteConfig.name, publishedTime: article.publishedAt, modifiedTime: article.updatedAt, authors: [article.author.name], ...(article.coverImage ? { images: [{ url: article.coverImage.url, alt: article.coverImage.alt }] } : {}) }, twitter: { card: 'summary_large_image', title: article.seo.ogTitle || title, description: article.seo.ogDescription || description, ...(article.coverImage ? { images: [article.coverImage.url] } : {}) } }
}
