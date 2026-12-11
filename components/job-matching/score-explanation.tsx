import { Info } from 'lucide-react'
import { SectionCard } from '@/components/shared/section-card'

export function ScoreExplanation() {
  return (
    <SectionCard
      title="How the skill overlap score works"
      description="A simple, transparent comparison between your skills and each role's requirements."
    >
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:gap-8">
        <div className="flex flex-col items-center gap-1 rounded-lg border bg-muted/40 px-6 py-5 text-center lg:min-w-96">
          <p className="font-mono text-sm text-foreground sm:text-base">
            <span className="text-success-foreground">Matching Skills</span>
            {' / '}
            <span>Total Required Skills</span>
            {' × 100'}
          </p>
          <p className="font-mono text-xs text-muted-foreground">e.g. 5 / 7 × 100 = 71%</p>
        </div>
        <ul className="flex flex-col gap-2 text-sm leading-relaxed text-muted-foreground">
          <li>Each role lists the skills it requires. A skill counts as matching when it appears in your profile.</li>
          <li>Every required skill has equal weight; roles with 70% or more are marked as strong matches.</li>
        </ul>
      </div>
      <p className="flex items-start gap-2 rounded-lg border border-warning/40 bg-warning/10 p-3 text-sm leading-relaxed text-warning-foreground">
        <Info className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
        <span>
          <strong className="font-semibold">Important:</strong> this score represents skill overlap only. It does not
          represent the probability of getting hired.
        </span>
      </p>
    </SectionCard>
  )
}
