import { FolderGit2, GraduationCap, Heart, Wrench } from 'lucide-react'
import { SampleBadge, SectionCard } from '@/components/shared/section-card'
import type { CareerRecommendation } from '@/lib/career-recommendations-sample'

const FACTORS = [
  { key: 'skills', label: 'Existing technical skills', icon: Wrench },
  { key: 'education', label: 'Educational background', icon: GraduationCap },
  { key: 'interests', label: 'Areas of interest', icon: Heart },
  { key: 'projects', label: 'Relevant projects', icon: FolderGit2 },
] as const

export function RecommendationExplanation({ careers }: { careers: CareerRecommendation[] }) {
  return (
    <SectionCard
      title="Why These Careers Fit"
      description="Each recommendation is explained using four parts of your sample profile."
      action={<SampleBadge />}
    >
      {careers.length === 0 ? (
        <p className="text-sm text-muted-foreground">No careers match the current filters.</p>
      ) : (
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          {careers.map((career) => (
            <article key={career.id} className="flex flex-col gap-3 rounded-lg border p-4">
              <h3 className="text-sm font-semibold text-foreground">{career.title}</h3>
              <dl className="flex flex-col gap-3">
                {FACTORS.map(({ key, label, icon: Icon }) => (
                  <div key={key} className="flex gap-3">
                    <Icon className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                    <div className="flex flex-col gap-0.5">
                      <dt className="text-xs font-medium text-muted-foreground">{label}</dt>
                      <dd className="text-sm leading-relaxed text-foreground/90">{career.explanation[key]}</dd>
                    </div>
                  </div>
                ))}
              </dl>
            </article>
          ))}
        </div>
      )}
    </SectionCard>
  )
}
