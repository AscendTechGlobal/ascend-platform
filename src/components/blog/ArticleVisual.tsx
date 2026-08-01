import { Braces, Cloud, Code2, GitBranch, Layers3, RefreshCw } from 'lucide-react'

const visuals: Record<string, typeof Code2> = {
  'Software Engineering': Code2,
  Cloud,
  'Digital Transformation': RefreshCw,
  'Enterprise Architecture': Layers3,
  APIs: Braces,
  DevOps: GitBranch,
}

export default function ArticleVisual({ category, className = '' }: { category: string; className?: string }) {
  const Icon = visuals[category] ?? Layers3
  return (
    <div className={`relative isolate overflow-hidden bg-[radial-gradient(circle_at_24%_18%,rgba(96,165,250,0.44),transparent_28%),radial-gradient(circle_at_84%_90%,rgba(37,99,235,0.36),transparent_35%),linear-gradient(135deg,#101827,#070b13)] ${className}`}>
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.055)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.055)_1px,transparent_1px)] bg-[size:28px_28px] [mask-image:linear-gradient(135deg,black,transparent)]" />
      <div className="absolute inset-[18%] rounded-full border border-blue-200/15" />
      <div className="absolute inset-[31%] rounded-full border border-white/10" />
      <Icon className="absolute left-1/2 top-1/2 h-12 w-12 -translate-x-1/2 -translate-y-1/2 text-blue-100/90 drop-shadow-[0_0_28px_rgba(96,165,250,0.65)]" strokeWidth={1.35} />
    </div>
  )
}
