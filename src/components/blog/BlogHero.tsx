import { BookOpen } from 'lucide-react'

export default function BlogHero() {
  return (
    <section className="section-shell overflow-hidden pb-8 pt-24 sm:pb-10 sm:pt-28">
      <div aria-hidden className="grid-dots absolute inset-0 opacity-50" />
      <div aria-hidden className="absolute left-1/2 top-0 h-80 w-[min(90vw,760px)] -translate-x-1/2 rounded-full bg-blue-500/15 blur-[120px]" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <span className="eyebrow"><BookOpen className="h-3.5 w-3.5" /> Ascend Tech Global · Knowledge Center</span>
        <h1 className="mt-5 max-w-4xl text-4xl font-semibold leading-[1.02] tracking-[-0.055em] text-white sm:text-5xl lg:text-6xl">
          Engenharia para empresas que constroem a <span className="brand-gradient-text">próxima geração</span> de produtos digitais.
        </h1>
        <p className="section-copy mt-5 max-w-2xl text-base leading-7 sm:text-[1.05rem]">
          Insights estratégicos sobre software, cloud e arquitetura para decisões tecnológicas mais claras, seguras e escaláveis.
        </p>
      </div>
    </section>
  )
}
