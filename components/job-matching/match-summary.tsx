import { Briefcase, Percent, Target } from 'lucide-react'

export function MatchSummary({
  total,
  strong,
  averageOverlap,
  threshold,
}: {
  total: number
  strong: number
  averageOverlap: number | null
  threshold: number
}) {
  const stats = [
    { label: 'Total Roles Compared', value: String(total), detail: 'Matching current filters', icon: Briefcase },
    { label: 'Strong Matches', value: String(strong), detail: `${threshold}% skill overlap or higher`, icon: Target },
    {
      label: 'Average Skill Overlap',
      value: averageOverlap === null ? '—' : `${averageOverlap}%`,
      detail: 'Across the roles shown',
      icon: Percent,
    },
  ]

  return (
    <dl className="grid grid-cols-1 gap-4 sm:grid-cols-3">
      {stats.map(({ label, value, detail, icon: Icon }) => (
        <div key={label} className="flex items-start justify-between gap-3 rounded-xl border bg-card p-5 shadow-xs">
          <div className="flex flex-col gap-2">
            <dt className="text-sm font-medium text-muted-foreground">{label}</dt>
            <dd className="font-mono text-3xl font-semibold tracking-tight text-foreground">{value}</dd>
            <dd className="text-xs text-muted-foreground">{detail}</dd>
          </div>
          <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-secondary text-secondary-foreground">
            <Icon className="size-5" aria-hidden="true" />
          </span>
        </div>
      ))}
    </dl>
  )
}
