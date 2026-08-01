import { MetadataRoute } from 'next'
import { siteConfig } from '@/data/site'
import { projects } from '@/data/projects'
import { getPublishedArticles } from '@/lib/cms/articles'

const LOCALES = ['pt-BR', 'en', 'es'] as const

function localeUrls(path: string) {
  return LOCALES.map((locale) => ({
    url: `${siteConfig.url}/${locale}${path}`,
    changeFrequency: 'monthly' as const,
    priority: path === '' ? 1.0 : 0.8,
  }))
}

export const revalidate = 300

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticRoutes: MetadataRoute.Sitemap = [
    ...localeUrls(''),
    ...localeUrls('/servicos'),
    ...localeUrls('/portfolio'),
    ...localeUrls('/sobre'),
    ...localeUrls('/contato'),
    ...localeUrls('/blog'),
  ]

  const portfolioRoutes: MetadataRoute.Sitemap = projects
    .filter((project) => project.published)
    .flatMap((project) =>
      LOCALES.map((locale) => ({
        url: `${siteConfig.url}/${locale}/portfolio/${project.slug}`,
        lastModified: new Date(project.updated_at ?? project.created_at),
        changeFrequency: 'monthly' as const,
        priority: 0.7,
      })),
    )

  const blogArticles = await getPublishedArticles()
  const blogRoutes: MetadataRoute.Sitemap = blogArticles.flatMap((article) =>
    LOCALES.map((locale) => ({
      url: `${siteConfig.url}/${locale}/blog/${article.slug}`,
      lastModified: new Date(article.updatedAt),
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    })),
  )

  return [...staticRoutes, ...portfolioRoutes, ...blogRoutes]
}
