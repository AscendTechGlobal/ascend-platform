import { FileQuestion } from 'lucide-react'

export default function EmptyState({ onReset }: { onReset: () => void }) { return <div className="rounded-[1.4rem] border border-dashed border-white/15 bg-white/[0.025] px-6 py-14 text-center"><FileQuestion className="mx-auto h-7 w-7 text-white/35" /><h2 className="mt-4 text-lg font-semibold text-white">Nenhum artigo encontrado</h2><p className="mt-2 text-sm text-white/52">Tente explorar outra categoria ou tema.</p><button onClick={onReset} className="mt-5 text-sm font-semibold text-blue-200 hover:text-white">Limpar filtros</button></div> }
