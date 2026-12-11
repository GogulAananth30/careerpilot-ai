import { CircleCheck, CircleDashed, Lightbulb, type LucideIcon } from 'lucide-react'
import { SampleBadge, SectionCard, SkillChip } from '@/components/shared/section-card'

function SkillGroup({
  title,
  description,
  icon: Icon,
  skills,
  tone,
  emptyText,
}: {
  title: string
  description: string
  icon: LucideIcon
  skills: string[]
  tone: 'neutral' | 'match' | 'missing'
  emptyText: string
}) {
  return (
    <div className="flex flex-col gap-3 rounded-lg border bg-background/60 p-4">
      <div className="flex items-start gap-3">
        <Icon className="mt-0.5 size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
        <div className="flex flex-col gap-0.5">
          <h3 className="text-sm font-semibold text-foreground">
            {title} <span className="font-mono text-xs font-normal text-muted-foreground">({skills.length})</span>
          </h3>
          <p className="text-xs leading-relaxed text-muted-foreground">{description}</p>
        </div>
      </div>
      {skills.length > 0 ? (
        <ul className="flex flex-wrap gap-2">
          {skills.map((skill) => (
            <li key={skill}>
              <SkillChip tone={tone}>{skill}</SkillChip>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-sm text-muted-foreground">{emptyText}</p>
      )}
    </div>
  )
}

export function SkillComparison({
  have,
  missing,
  recommended,
}: {
  have: string[]
  missing: string[]
  recommended: string[]
}) {
  return (
    <SectionCard
      title="Skill Comparison"
      description="Your sample skills compared with what this role requires."
      action={<SampleBadge />}
    >
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <SkillGroup
          title="Skills You Have"
          description="Required skills already in your profile."
          icon={CircleCheck}
          skills={have}
          tone="match"
          emptyText="None of the required skills yet."
        />
        <SkillGroup
          title="Missing Skills"
          description="Required skills you haven't shown yet."
          icon={CircleDashed}
          skills={missing}
          tone="missing"
          emptyText="You cover every required skill."
        />
        <SkillGroup
          title="Recommended Skills"
          description="Not required, but useful extras for this career."
          icon={Lightbulb}
          skills={recommended}
          tone="neutral"
          emptyText="No extra recommendations."
        />
      </div>
    </SectionCard>
  )
}
