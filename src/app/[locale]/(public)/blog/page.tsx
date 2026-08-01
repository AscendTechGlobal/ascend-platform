import type { Metadata } from 'next'
import { setRequestLocale } from 'next-intl/server'
import { buildBlogArchiveMetadata } from '@/components/blog/seo'
import { getPublishedArticles } from '@/lib/cms/articles'
import { getPublishedCategories } from '@/lib/cms/categories'
import { getPublishedTags } from '@/lib/cms/tags'
import BlogHero from '@/components/blog/BlogHero'
import FeaturedArticle from '@/components/blog/FeaturedArticle'
import BlogArticleList from '@/components/blog/BlogArticleList'
import NewsletterCTA from '@/components/blog/NewsletterCTA'

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> { const { locale } = await params; return buildBlogArchiveMetadata({ locale }) }

export default async function BlogPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  setRequestLocale(locale)
  const [articles, categories, tags] = await Promise.all([getPublishedArticles(), getPublishedCategories(), getPublishedTags()])
  const featured = articles.find((article) => article.featured) ?? articles[0]
  return <><BlogHero />{featured ? <section className="px-4 pb-6 sm:px-6 lg:px-8"><div className="mx-auto max-w-7xl"><FeaturedArticle article={featured} /></div></section> : null}<BlogArticleList articles={featured ? articles.filter((article) => article.id !== featured.id) : articles} categories={categories.map((category) => category.name)} tags={tags.map((tag) => tag.name)} /><NewsletterCTA /></>
}
