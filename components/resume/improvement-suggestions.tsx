import { Lightbulb } from 'lucide-react'
import { SampleBadge, SectionCard } from '@/components/shared/section-card'
import { suggestions, type Suggestion } from '@/lib/resume-sample'
import { cn } from '@/lib/utils'

const priorityStyles: Record<Suggestion['priority'], string> = {
  High: 'bg-destructive/10 text-destructive',
  Medium: 'bg-warning/15 text-warning-foreground',
  Low: 'bg-muted text-foreground/80',
}

export function ImprovementSuggestions() {
  return (
    <SectionCard
      title="Improvement Suggestions"
      description="Changes that would most improve this resume, highest impact first."
      action={<SampleBadge />}
    >
      <ul className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {suggestions.map((s) => (
          <li key={s.title} className="flex gap-3 rounded-lg border bg-background p-4">
            <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-secondary text-secondary-foreground">
              <Lightbulb className="size-4" aria-hidden="true" />
            </span>
            <div className="flex min-w-0 flex-col gap-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="text-sm font-semibold text-foreground">{s.title}</h3>
                <span className={cn('rounded-md px-2 py-0.5 text-xs font-medium', priorityStyles[s.priority])}>
                  {s.priority} priority
                </span>
              </div>
              <p className="text-sm leading-relaxed text-muted-foreground">{s.detail}</p>
            </div>
          </li>
        ))}
      </ul>
    </SectionCard>
  )
}
