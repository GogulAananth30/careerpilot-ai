import { CircleCheck, CircleDashed, ListChecks, Percent } from 'lucide-react'

export function SkillSummary({
  required,
  have,
  missing,
}: {
  required: number
  have: number
  missing: number
}) {
  const coverage = required === 0 ? 0 : Math.round((have / required) * 100)
  const stats = [
    { label: 'Total Required Skills', value: String(required), detail: 'For the selected role', icon: ListChecks },
    { label: 'Skills You Have', value: String(have), detail: 'Already in your profile', icon: CircleCheck },
    { label: 'Missing Skills', value: String(missing), detail: 'To learn for this role', icon: CircleDashed },
    { label: 'Overall Skill Coverage', value: `${coverage}%`, detail: `${have} of ${required} required skills`, icon: Percent },
  ]

  return (
    <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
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
