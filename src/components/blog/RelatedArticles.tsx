import type { CmsArticle } from '@/lib/cms/types'
import ArticleCard from './ArticleCard'

export default function RelatedArticles({ articles }: { articles: CmsArticle[] }) { return <section className="border-t border-white/8 py-14 sm:py-20"><div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"><p className="text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-blue-200/70">Continue explorando</p><h2 className="mt-3 text-3xl font-semibold tracking-[-0.04em] text-white">Conteúdos relacionados</h2><p className="mt-3 max-w-xl text-sm leading-6 text-white/48">Perspectivas complementares para aprofundar a conversa.</p><div className="mt-7 grid gap-5 md:grid-cols-2">{articles.map((article) => <ArticleCard key={article.slug} article={article} />)}</div></div></section> }
