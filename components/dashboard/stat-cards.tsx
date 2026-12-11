import { Briefcase, FileText, Layers, Mic } from 'lucide-react'
import { stats, type Stat } from '@/lib/sample-data'

const icons: Record<Stat['icon'], typeof FileText> = {
  resume: FileText,
  jobs: Briefcase,
  skills: Layers,
  interviews: Mic,
}

export function StatCards() {
  return (
    <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {stats.map((stat) => {
        const Icon = icons[stat.icon]
        return (
          <li
            key={stat.label}
            className="flex items-start justify-between gap-4 rounded-xl border bg-card p-5 shadow-xs transition-all hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-md"
          >
            <div className="flex flex-col gap-1.5">
              <p className="text-sm font-medium text-muted-foreground">{stat.label}</p>
              <p className="font-mono text-2xl font-semibold tracking-tight text-foreground">{stat.value}</p>
              <p className="text-xs text-muted-foreground">{stat.detail}</p>
            </div>
            <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-secondary text-secondary-foreground">
              <Icon className="size-5" aria-hidden="true" />
            </span>
          </li>
        )
      })}
    </ul>
  )
}
