import { SampleBadge, SectionCard } from '@/components/shared/section-card'
import { PRIORITY_ORDER, type MissingSkill, type Priority } from '@/lib/skill-gap-sample'
import { cn } from '@/lib/utils'

const PRIORITY_STYLES: Record<Priority, { badge: string; label: string }> = {
  High: { badge: 'bg-destructive/10 text-destructive', label: 'Learn these first' },
  Medium: { badge: 'bg-warning/15 text-warning-foreground', label: 'Learn next' },
  Low: { badge: 'bg-muted text-muted-foreground', label: 'Nice to have' },
}

export function PriorityBadge({ priority }: { priority: Priority }) {
  return (
    <span className={cn('inline-flex items-center rounded-md px-2 py-0.5 text-xs font-medium', PRIORITY_STYLES[priority].badge)}>
      {priority} priority
    </span>
  )
}

export function SkillPriority({ skills }: { skills: MissingSkill[] }) {
  return (
    <SectionCard
      title="Skill Priority"
      description="Missing skills ranked by how much they matter for this role."
      action={<SampleBadge />}
    >
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        {PRIORITY_ORDER.map((priority) => {
          const group = skills.filter((skill) => skill.priority === priority)
          return (
            <section key={priority} aria-label={`${priority} priority skills`} className="flex flex-col gap-3">
              <div className="flex items-center justify-between gap-2">
                <PriorityBadge priority={priority} />
                <span className="text-xs text-muted-foreground">{PRIORITY_STYLES[priority].label}</span>
              </div>
              {group.length > 0 ? (
                <ul className="flex flex-col gap-3">
                  {group.map((skill) => (
                    <li key={skill.name} className="flex flex-col gap-1 rounded-lg border bg-background/60 p-4">
                      <h3 className="text-sm font-semibold text-foreground">{skill.name}</h3>
                      <p className="text-sm leading-relaxed text-muted-foreground">{skill.reason}</p>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="rounded-lg border border-dashed p-4 text-sm text-muted-foreground">
                  No {priority.toLowerCase()} priority gaps for this role.
                </p>
              )}
            </section>
          )
        })}
      </div>
    </SectionCard>
  )
}
