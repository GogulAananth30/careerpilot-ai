import { SampleBadge, SectionCard, SkillChip } from '@/components/shared/section-card'
import { skillGroups } from '@/lib/resume-sample'

export function SkillsAnalysis() {
  return (
    <SectionCard title="Skills Analysis" description="Skills found in your resume, grouped by category." action={<SampleBadge />}>
      <div className="flex flex-col gap-5">
        {skillGroups.map((group) => (
          <div key={group.category} className="flex flex-col gap-2.5">
            <h3 className="flex items-center gap-2 text-sm font-medium text-foreground">
              {group.category}
              <span className="font-mono text-xs text-muted-foreground">{group.skills.length}</span>
            </h3>
            <ul className="flex flex-wrap gap-2">
              {group.skills.map((skill) => (
                <li key={skill}>
                  <SkillChip>{skill}</SkillChip>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </SectionCard>
  )
}
