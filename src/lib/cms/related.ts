import 'server-only'

import type { CmsArticle } from './types'
import { getPublishedArticles } from './articles'

export async function getRelatedArticles(article: CmsArticle, limit = 2) {
  const articles = await getPublishedArticles()
  const sameCategory = articles.filter((item) => item.id !== article.id && item.category === article.category)
  const sameTags = articles.filter((item) => item.id !== article.id && item.category !== article.category && item.tags.some((tag) => article.tags.includes(tag)))
  return [...sameCategory, ...sameTags].slice(0, limit)
}
