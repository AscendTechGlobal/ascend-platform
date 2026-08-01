'use client'

import { useMemo, useState } from 'react'
import type { CmsArticle } from '@/lib/cms/types'
import ArticleCard from './ArticleCard'
import CategoryFilter from './CategoryFilter'
import EmptyState from './EmptyState'
import Pagination from './Pagination'
import TagFilter from './TagFilter'

export default function BlogArticleList({ articles, categories, tags }: { articles: CmsArticle[]; categories: string[]; tags: string[] }) {
  const [category, setCategory] = useState('Todos')
  const [tag, setTag] = useState<string | null>(null)
  const filtered = useMemo(() => articles.filter((article) => (category === 'Todos' || article.category === category) && (!tag || article.tags.includes(tag))), [articles, category, tag])
  const reset = () => { setCategory('Todos'); setTag(null) }
  return <section id="artigos" className="scroll-mt-28 px-4 py-12 sm:px-6 sm:py-16 lg:px-8"><div className="mx-auto max-w-7xl"><div className="border-b border-white/8 pb-8"><div><p className="text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-blue-200/70">Biblioteca</p><h2 className="mt-3 text-3xl font-semibold tracking-[-0.04em] text-white">Explore por tema</h2></div><div className="mt-7"><p className="mb-3 text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-white/38">Categorias</p><CategoryFilter categories={categories} selected={category} onSelect={setCategory} /></div><div className="mt-6 border-t border-white/8 pt-5"><p className="mb-2 text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-white/38">Tópicos populares</p><TagFilter tags={tags} selected={tag} onSelect={setTag} /></div></div>{filtered.length ? <><div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">{filtered.map((article) => <ArticleCard key={article.slug} article={article} />)}</div><Pagination total={filtered.length} /></> : <div className="mt-8"><EmptyState onReset={reset} /></div>}</div></section>
}
