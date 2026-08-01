export default function TagFilter({ tags, selected, onSelect }: { tags: string[]; selected: string | null; onSelect: (tag: string | null) => void }) {
  return <div className="flex flex-wrap gap-x-4 gap-y-2.5" aria-label="Filtrar por tema">
    {tags.map((tag) => <button key={tag} onClick={() => onSelect(selected === tag ? null : tag)} aria-pressed={selected === tag} className={`rounded-md py-1 text-xs transition-colors duration-200 focus-visible:outline-offset-2 ${selected === tag ? 'text-blue-200' : 'text-white/40 hover:text-white/75'}`}>#{tag}</button>)}
  </div>
}
