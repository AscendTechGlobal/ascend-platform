import 'server-only'

import { createCmsClient, ASCEND_TECH_GLOBAL_SITE_KEY, publishedAtOrBeforeNow } from './client'
import { getMediaUrl } from './media'
import type { CmsArticle } from './types'

type CmsArticleRow = Record<string, unknown>

const articleSelect = `
  id,title,slug,excerpt,content,published_at,updated_at,featured,
  seo_title,meta_description,canonical_url,og_title,og_description,
  site:cms_sites!inner(key),
  category:cms_categories(name,slug),
  author:cms_authors!cms_articles_author_id_fkey(name,role),
  cover:cms_media!cms_articles_cover_media_id_fkey(storage_path,alt_text),
  cms_article_tags(cms_tags(name,slug))
`

function stripHtml(value: string) {
  return value.replace(/<[^>]*>/g, ' ').replace(/&nbsp;/gi, ' ').replace(/&amp;/gi, '&').replace(/&quot;/gi, '"').replace(/&#39;/gi, "'").replace(/\s+/g, ' ').trim()
}

function toContentSections(content: string | null) {
  const source = content ?? ''
  const matches = [...source.matchAll(/<h[2-4][^>]*>([\s\S]*?)<\/h[2-4]>/gi)]
  const sections = matches.map((match, index) => {
    const start = (match.index ?? 0) + match[0].length
    const end = matches[index + 1]?.index ?? source.length
    const body = source.slice(start, end)
    const paragraphs = [...body.matchAll(/<p[^>]*>([\s\S]*?)<\/p>/gi)].map((paragraph) => stripHtml(paragraph[1])).filter(Boolean)
    return { heading: stripHtml(match[1]), paragraphs }
  }).filter((section) => section.heading || section.paragraphs.length)

  if (sections.length) return sections

  const paragraphs = [...source.matchAll(/<p[^>]*>([\s\S]*?)<\/p>/gi)].map((paragraph) => stripHtml(paragraph[1])).filter(Boolean)
  const fallback = paragraphs.length ? paragraphs : [stripHtml(source)].filter(Boolean)
  return fallback.length ? [{ heading: 'Visão geral', paragraphs: fallback }] : []
}

function initials(name: string) {
  return name.split(/\s+/).filter(Boolean).slice(0, 2).map((part) => part[0]).join('').toUpperCase() || 'AT'
}

export async function mapCmsArticle(row: CmsArticleRow): Promise<CmsArticle> {
  const rawAuthor = row.author as { name?: string | null; role?: string | null } | null
  const authorName = rawAuthor?.name || 'Ascend Tech Global'
  const rawCategory = row.category as { name?: string | null } | null
  const tagLinks = (row.cms_article_tags as Array<{ cms_tags?: { name?: string | null } | null }> | null) ?? []
  const content = typeof row.content === 'string' ? row.content : null
  const words = stripHtml(content ?? '').split(/\s+/).filter(Boolean).length
  const cover = row.cover as { storage_path?: string | null; alt_text?: string | null } | null
  const coverUrl = await getMediaUrl(cover?.storage_path)

  return {
    id: String(row.id), slug: String(row.slug), title: String(row.title), excerpt: typeof row.excerpt === 'string' && row.excerpt.trim() ? row.excerpt : 'Leia a análise completa da Ascend Tech Global.', content: toContentSections(content),
    category: rawCategory?.name || 'Tecnologia', tags: tagLinks.flatMap((link) => link.cms_tags?.name ? [link.cms_tags.name] : []),
    publishedAt: String(row.published_at), updatedAt: typeof row.updated_at === 'string' ? row.updated_at : String(row.published_at), readingTime: `${Math.max(1, Math.ceil(words / 220))} min de leitura`,
    author: { name: authorName, role: rawAuthor?.role || 'Ascend Tech Global', initials: initials(authorName) }, featured: Boolean(row.featured),
    coverImage: coverUrl ? { url: coverUrl, alt: cover?.alt_text || String(row.title) } : null,
    seo: { title: typeof row.seo_title === 'string' && row.seo_title ? row.seo_title : String(row.title), description: typeof row.meta_description === 'string' && row.meta_description ? row.meta_description : (typeof row.excerpt === 'string' ? row.excerpt : String(row.title)), canonicalUrl: typeof row.canonical_url === 'string' ? row.canonical_url : null, ogTitle: typeof row.og_title === 'string' ? row.og_title : null, ogDescription: typeof row.og_description === 'string' ? row.og_description : null },
  }
}

export async function getPublishedArticles(): Promise<CmsArticle[]> {
  const client = createCmsClient()
  if (!client) return []
  const { data, error } = await client.from('cms_articles').select(articleSelect).eq('site.key', ASCEND_TECH_GLOBAL_SITE_KEY).eq('status', 'published').eq('is_active', true).is('deleted_at', null).not('published_at', 'is', null).lte('published_at', publishedAtOrBeforeNow()).order('featured', { ascending: false }).order('published_at', { ascending: false })
  if (error) { console.error('CMS article list unavailable:', error.message); return [] }
  return Promise.all((data ?? []).map((row) => mapCmsArticle(row as CmsArticleRow)))
}

export async function getPublishedArticleBySlug(slug: string): Promise<CmsArticle | null> {
  const client = createCmsClient()
  if (!client) return null
  const { data, error } = await client.from('cms_articles').select(articleSelect).eq('site.key', ASCEND_TECH_GLOBAL_SITE_KEY).eq('slug', slug).eq('status', 'published').eq('is_active', true).is('deleted_at', null).not('published_at', 'is', null).lte('published_at', publishedAtOrBeforeNow()).maybeSingle()
  if (error) { console.error('CMS article unavailable:', error.message); return null }
  return data ? mapCmsArticle(data as CmsArticleRow) : null
}

export async function getPublishedArticleSlugs() {
  const client = createCmsClient()
  if (!client) return []
  const { data } = await client.from('cms_articles').select('slug,site:cms_sites!inner(key)').eq('site.key', ASCEND_TECH_GLOBAL_SITE_KEY).eq('status', 'published').eq('is_active', true).is('deleted_at', null).not('published_at', 'is', null).lte('published_at', publishedAtOrBeforeNow())
  return (data ?? []).flatMap((article) => typeof article.slug === 'string' ? [article.slug] : [])
}
