export type CmsAuthor = { name: string; role: string; initials: string }

export type CmsArticle = {
  id: string
  slug: string
  title: string
  excerpt: string
  content: Array<{ heading: string; paragraphs: string[] }>
  category: string
  tags: string[]
  publishedAt: string
  updatedAt: string
  readingTime: string
  author: CmsAuthor
  featured: boolean
  coverImage: { url: string; alt: string } | null
  seo: { title: string; description: string; canonicalUrl: string | null; ogTitle: string | null; ogDescription: string | null }
}

export type CmsCategory = { name: string; slug: string }
export type CmsTag = { name: string; slug: string }
