import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { setRequestLocale } from 'next-intl/server'
import { ArrowLeft, Clock3 } from 'lucide-react'
import { siteConfig } from '@/data/site'
import { Link } from '@/i18n/navigation'
import ArticleVisual from '@/components/blog/ArticleVisual'
import AuthorCard from '@/components/blog/AuthorCard'
import Breadcrumb from '@/components/blog/Breadcrumb'
import RelatedArticles from '@/components/blog/RelatedArticles'
import ShareButtons from '@/components/blog/ShareButtons'
import NewsletterCTA from '@/components/blog/NewsletterCTA'
import { getPublishedArticleBySlug } from '@/lib/cms/articles'
import { getRelatedArticles } from '@/lib/cms/related'
import { getArticleMetadata } from '@/lib/cms/metadata'

export const revalidate = 300

export async function generateMetadata({ params }: { params: Promise<{ locale: string; slug: string }> }): Promise<Metadata> {
  const { locale, slug } = await params; const article = await getPublishedArticleBySlug(slug); if (!article) return {}
  return getArticleMetadata(article, locale)
}

export default async function ArticlePage({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = await params; setRequestLocale(locale); const article = await getPublishedArticleBySlug(slug); if (!article) notFound()
  const url = `${siteConfig.url}/${locale}/blog/${article.slug}`
  const breadcrumbSchema = { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Início', item: `${siteConfig.url}/${locale}` }, { '@type': 'ListItem', position: 2, name: 'Blog', item: `${siteConfig.url}/${locale}/blog` }, { '@type': 'ListItem', position: 3, name: article.title, item: url }] }
  const articleSchema = { '@context': 'https://schema.org', '@type': 'Article', headline: article.title, description: article.excerpt, datePublished: article.publishedAt, dateModified: article.updatedAt, mainEntityOfPage: { '@type': 'WebPage', '@id': url }, author: { '@type': 'Organization', name: article.author.name }, publisher: { '@type': 'Organization', name: siteConfig.name, url: siteConfig.url, logo: { '@type': 'ImageObject', url: `${siteConfig.url}/file_000.png` } }, ...(article.coverImage ? { image: [article.coverImage.url] } : {}) }
  const related = await getRelatedArticles(article)
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <article className="pb-8 pt-28 sm:pt-32">
        <header className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Breadcrumb current={article.title} />
          <Link href="/blog" className="mt-7 inline-flex items-center gap-2 text-sm text-white/52 transition-colors duration-200 hover:text-white"><ArrowLeft className="h-4 w-4" />Todos os artigos</Link>
          <p className="mt-9 text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-blue-200/80">{article.category}</p>
          <h1 className="mt-4 max-w-4xl text-4xl font-semibold leading-[1.05] tracking-[-0.055em] text-white sm:text-5xl lg:text-6xl">{article.title}</h1>
          <p className="mt-6 max-w-3xl text-[1.05rem] leading-8 text-white/60">{article.excerpt}</p>
          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-y border-white/8 py-4"><div className="flex items-center gap-3 text-sm text-white/50"><span>{article.author.name}</span><span className="h-1 w-1 rounded-full bg-white/30" /><span className="inline-flex items-center gap-1.5"><Clock3 className="h-4 w-4" />{article.readingTime}</span></div><ShareButtons title={article.title} /></div>
        </header>
        <div className="mx-auto mt-10 max-w-6xl px-4 sm:px-6 lg:px-8"><ArticleVisual category={article.category} className="aspect-[21/9] rounded-[1.75rem] border border-white/10" /></div>
        <div className="mx-auto max-w-3xl px-4 pb-16 pt-12 sm:px-6 sm:pt-16 lg:px-8"><div className="space-y-12">{article.content.map((section) => <section key={section.heading}><h2 className="text-2xl font-semibold leading-tight tracking-[-0.035em] text-white sm:text-[1.7rem]">{section.heading}</h2>{section.paragraphs.map((paragraph) => <p key={paragraph} className="mt-5 text-[1.02rem] leading-8 text-white/62">{paragraph}</p>)}</section>)}</div><div className="mt-12 flex flex-wrap gap-2">{article.tags.map((tag) => <span key={tag} className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs text-white/57">#{tag}</span>)}</div><AuthorCard author={article.author} /></div>
      </article>
      {related.length ? <RelatedArticles articles={related} /> : null}
      <NewsletterCTA />
    </>
  )
}
