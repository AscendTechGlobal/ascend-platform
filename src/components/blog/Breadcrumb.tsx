import { ChevronRight } from 'lucide-react'
import { Link } from '@/i18n/navigation'

export default function Breadcrumb({ current }: { current?: string }) { return <nav aria-label="Navegação estrutural" className="flex flex-wrap items-center gap-2 text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-white/38"><Link href="/" className="transition-colors hover:text-white/75">Início</Link><ChevronRight className="h-3.5 w-3.5" /><Link href="/blog" className="transition-colors hover:text-white/75">Blog</Link>{current ? <><ChevronRight className="h-3.5 w-3.5" /><span className="max-w-56 truncate text-blue-100/80 sm:max-w-md">{current}</span></> : null}</nav> }
