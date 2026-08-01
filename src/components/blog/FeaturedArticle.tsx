import { ArrowRight, Clock3 } from 'lucide-react'
import { Link } from '@/i18n/navigation'
import type { CmsArticle } from '@/lib/cms/types'
import ArticleVisual from './ArticleVisual'

export default function FeaturedArticle({ article }: { article: CmsArticle }) {
  return <article className="premium-panel group grid overflow-hidden rounded-[1.75rem] lg:grid-cols-[1.1fr_0.9fr]">
    <div className="flex flex-col justify-center p-6 sm:p-8 lg:p-10">
      <p className="text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-blue-200/80">Em destaque <span className="mx-1.5 text-white/25">/</span> {article.category}</p>
      <h2 className="mt-4 max-w-2xl text-3xl font-semibold leading-[1.08] tracking-[-0.045em] text-white sm:text-[2.35rem]"><Link href={`/blog/${article.slug}`} className="after:absolute after:inset-0">{article.title}</Link></h2>
      <p className="mt-4 max-w-xl text-[0.95rem] leading-7 text-white/58">{article.excerpt}</p>
      <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-white/48"><span>{article.author.role}</span><span className="inline-flex items-center gap-1.5"><Clock3 className="h-4 w-4" />{article.readingTime}</span></div>
      <span className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-blue-100 transition-colors group-hover:text-white">Ler perspectiva <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" /></span>
    </div>
    <ArticleVisual category={article.category} className="min-h-64 border-t border-white/8 lg:min-h-full lg:border-l lg:border-t-0" />
  </article>
}
