import Link from 'next/link'
import { ArrowUpRight, Code2, BarChart3, BrainCircuit } from 'lucide-react'
import { SectionCard, SampleBadge, SkillChip } from '@/components/shared/section-card'
import { careerRecommendations } from '@/lib/sample-data'

const roleIcons = [Code2, BarChart3, BrainCircuit]

export function CareerRecommendations() {
  return (
    <SectionCard
      title="Career Recommendations"
      description="Paths suggested from the skills found in your profile."
      action={
        <Link
          href="/career-recommendations"
          className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
        >
          View all
          <ArrowUpRight className="size-4" aria-hidden="true" />
        </Link>
      }
    >
      <ul className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {careerRecommendations.map((rec, i) => {
          const Icon = roleIcons[i % roleIcons.length]
          return (
            <li
              key={rec.title}
              className="group flex flex-col gap-4 rounded-lg border bg-card p-4 transition-all hover:border-primary/40 hover:shadow-md"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="flex size-9 items-center justify-center rounded-lg bg-secondary text-secondary-foreground">
                  <Icon className="size-4.5" aria-hidden="true" />
                </span>
                <SampleBadge />
              </div>
              <div className="flex flex-col gap-1.5">
                <h3 className="font-semibold text-foreground">{rec.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{rec.summary}</p>
              </div>
              <div className="mt-auto flex flex-col gap-3">
                <div className="flex flex-wrap gap-1.5">
                  {rec.reasons.map((r) => (
                    <SkillChip key={r}>{r}</SkillChip>
                  ))}
                </div>
                <p className="border-t pt-3 text-xs text-muted-foreground">
                  <span className="font-mono font-semibold text-foreground">
                    {rec.alignedSkills}/{rec.totalSkills}
                  </span>{' '}
                  core skills already in your profile
                </p>
              </div>
            </li>
          )
        })}
      </ul>
    </SectionCard>
  )
}
