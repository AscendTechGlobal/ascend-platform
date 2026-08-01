import { ArrowUpRight, Clock3 } from 'lucide-react'
import { Link } from '@/i18n/navigation'
import type { CmsArticle } from '@/lib/cms/types'
import ArticleVisual from './ArticleVisual'

export default function ArticleCard({ article }: { article: CmsArticle }) {
  const date = new Intl.DateTimeFormat('pt-BR', { day: '2-digit', month: 'short', year: 'numeric' }).format(new Date(`${article.publishedAt}T12:00:00`))
  return (
    <article className="glow-card group flex h-full flex-col rounded-[1.4rem] transition-[transform,border-color,box-shadow] duration-300 ease-out">
      <ArticleVisual category={article.category} className="aspect-[16/9] border-b border-white/8" />
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex items-center justify-between gap-3 text-[0.65rem] font-semibold uppercase tracking-[0.16em]">
          <span className="text-blue-200/80">{article.category}</span><span className="shrink-0 text-white/38">{date}</span>
        </div>
        <h2 className="mt-3.5 text-[1.35rem] font-semibold leading-[1.16] tracking-[-0.035em] text-white sm:text-[1.45rem]">
          <Link href={`/blog/${article.slug}`} className="after:absolute after:inset-0">{article.title}</Link>
        </h2>
        <p className="mt-3 text-sm leading-6 text-white/48">{article.excerpt}</p>
        <div className="mt-5 flex items-center justify-between border-t border-white/8 pt-4 text-xs text-white/42">
          <span className="inline-flex items-center gap-1.5"><Clock3 className="h-3.5 w-3.5" />{article.readingTime}</span>
          <span className="inline-flex items-center gap-1 font-semibold text-white/74 transition-colors group-hover:text-white">Ler artigo <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" /></span>
        </div>
      </div>
    </article>
  )
}
