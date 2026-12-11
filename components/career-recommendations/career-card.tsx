import { Star } from 'lucide-react'
import { SkillList, SkillOverlapBar } from '@/components/job-matching/job-role-card'
import { SampleBadge } from '@/components/shared/section-card'
import { Button } from '@/components/ui/button'
import { getCareerCoverage, type CareerRecommendation } from '@/lib/career-recommendations-sample'
import { cn } from '@/lib/utils'

export function CareerCard({
  career,
  preferred,
  onViewDetails,
  onTogglePreferred,
}: {
  career: CareerRecommendation
  preferred: boolean
  onViewDetails: (career: CareerRecommendation) => void
  onTogglePreferred: (id: string) => void
}) {
  const { have, missing, coverage } = getCareerCoverage(career)

  return (
    <article
      className={cn(
        'flex flex-col gap-4 rounded-xl border bg-card p-5 shadow-xs transition-colors',
        preferred && 'border-primary ring-1 ring-primary',
      )}
    >
      <header className="flex items-start justify-between gap-3">
        <div className="flex flex-col gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-md bg-muted px-2 py-0.5 text-xs font-medium text-foreground/80">{career.category}</span>
            <SampleBadge />
            {preferred ? (
              <span className="inline-flex items-center gap-1 rounded-md bg-primary px-2 py-0.5 text-xs font-medium text-primary-foreground">
                <Star className="size-3 fill-current" aria-hidden="true" />
                Preferred
              </span>
            ) : null}
          </div>
          <h3 className="text-lg font-semibold tracking-tight text-card-foreground">{career.title}</h3>
        </div>
        <div className="flex shrink-0 flex-col items-end">
          <span className="font-mono text-2xl font-semibold text-primary">{coverage}%</span>
          <span className="text-xs text-muted-foreground">skill coverage</span>
        </div>
      </header>

      <p className="text-sm leading-relaxed text-pretty text-muted-foreground">{career.description}</p>

      <div className="flex flex-col gap-1 rounded-lg bg-secondary/60 p-3">
        <span className="text-xs font-semibold text-secondary-foreground">Why this is recommended</span>
        <p className="text-sm leading-relaxed text-pretty text-foreground/90">{career.whyRecommended}</p>
      </div>

      <div className="flex flex-col gap-1">
        <SkillOverlapBar required={career.requiredSkills} matching={have} />
        <p className="sr-only">
          Skill overlap for {career.title}: {have.length} of {career.requiredSkills.length} required skills matched.
        </p>
      </div>

      <dl className="flex flex-col gap-3">
        <SkillList label="Relevant existing skills" skills={have} tone="match" />
        <SkillList label="Skills to develop" skills={missing} tone="missing" />
      </dl>

      <footer className="mt-auto flex flex-wrap items-center justify-end gap-2 border-t pt-4">
        <Button
          variant={preferred ? 'secondary' : 'ghost'}
          aria-pressed={preferred}
          aria-label={preferred ? `Remove ${career.title} as preferred career` : `Set ${career.title} as preferred career`}
          onClick={() => onTogglePreferred(career.id)}
        >
          <Star className={cn(preferred && 'fill-current')} aria-hidden="true" />
          {preferred ? 'Preferred career' : 'Set as preferred'}
        </Button>
        <Button variant="outline" onClick={() => onViewDetails(career)} aria-label={`View details for ${career.title}`}>
          View details
        </Button>
      </footer>
    </article>
  )
}
