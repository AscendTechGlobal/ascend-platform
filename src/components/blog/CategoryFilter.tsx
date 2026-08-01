export default function CategoryFilter({ categories, selected, onSelect }: { categories: string[]; selected: string; onSelect: (category: string) => void }) {
  return <div className="flex flex-wrap gap-2.5" aria-label="Filtrar por categoria">
    {(['Todos', ...categories] as const).map((category) => <button key={category} onClick={() => onSelect(category)} aria-pressed={selected === category} className={`rounded-full border px-3.5 py-2 text-xs font-medium transition-[color,background-color,border-color,transform] duration-200 focus-visible:outline-offset-2 ${selected === category ? 'border-blue-300/35 bg-blue-400/15 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.11)]' : 'border-white/10 bg-white/[0.025] text-white/58 hover:border-white/20 hover:bg-white/[0.06] hover:text-white'}`}>{category}</button>)}
  </div>
}
