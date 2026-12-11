'use client'

import { Check, MessagesSquare, Star } from 'lucide-react'
import { SkillList } from '@/components/job-matching/job-role-card'
import { SampleBadge, SkillChip } from '@/components/shared/section-card'
import { Button } from '@/components/ui/button'
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { getCareerCoverage, type CareerRecommendation } from '@/lib/career-recommendations-sample'
import { cn } from '@/lib/utils'

function DetailSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="flex flex-col gap-2">
      <h3 className="text-sm font-semibold text-foreground">{title}</h3>
      {children}
    </section>
  )
}

export function CareerDetailsDialog({
  career,
  preferred,
  onOpenChange,
  onTogglePreferred,
}: {
  career: CareerRecommendation | null
  preferred: boolean
  onOpenChange: (open: boolean) => void
  onTogglePreferred: (id: string) => void
}) {
  const coverage = career ? getCareerCoverage(career) : null

  return (
    <Dialog open={career !== null} onOpenChange={onOpenChange}>
      <DialogContent>
        {career && coverage ? (
          <>
            <DialogHeader>
              <div className="flex flex-wrap items-center gap-2">
                <SampleBadge />
                <span className="rounded-md bg-muted px-2 py-0.5 text-xs font-medium text-foreground/80">{career.category}</span>
                <span className="rounded-md bg-muted px-2 py-0.5 font-mono text-xs font-medium text-foreground/80">
                  {coverage.coverage}% skill coverage
                </span>
              </div>
              <DialogTitle>{career.title}</DialogTitle>
            </DialogHeader>

            <DetailSection title="Role overview">
              <DialogDescription>{career.overview}</DialogDescription>
            </DetailSection>

            <DetailSection title="Common responsibilities">
              <ul className="flex flex-col gap-1.5">
                {career.responsibilities.map((item) => (
                  <li key={item} className="flex gap-2 leading-relaxed text-foreground/90">
                    <Check className="mt-0.5 size-4 shrink-0 text-success" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </DetailSection>

            <dl className="flex flex-col gap-4">
              <SkillList label="Required technical skills" skills={career.requiredSkills} />
              <SkillList label="Skills you already have" skills={coverage.have} tone="match" />
              <SkillList label="Skills to develop" skills={coverage.missing} tone="missing" />
              <SkillList label="Recommended additional skills" skills={career.additionalSkills} />
            </dl>

            <DetailSection title="Suggested learning roadmap">
              <ol className="flex flex-col gap-2">
                {career.roadmap.map((stage, index) => (
                  <li key={`${career.id}-${stage.title}`} className="flex gap-3 rounded-lg border bg-card p-3">
                    <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-secondary font-mono text-xs font-semibold text-secondary-foreground">
                      {index + 1}
                    </span>
                    <div className="flex flex-col gap-0.5">
                      <span className="font-medium text-foreground">{stage.title}</span>
                      <span className="leading-relaxed text-muted-foreground">{stage.detail}</span>
                    </div>
                  </li>
                ))}
              </ol>
            </DetailSection>

            <DetailSection title="Related interview preparation topics">
              <div className="flex flex-wrap gap-1.5">
                {career.interviewTopics.map((topic) => (
                  <SkillChip key={topic}>
                    <MessagesSquare className="mr-1 size-3" aria-hidden="true" />
                    {topic}
                  </SkillChip>
                ))}
              </div>
            </DetailSection>

            <p className="text-xs leading-relaxed text-muted-foreground">
              Sample content for demonstration. Not a guarantee of employment or salary.
            </p>

            <DialogFooter>
              <DialogClose render={<Button variant="outline" />}>Close</DialogClose>
              <Button
                variant={preferred ? 'secondary' : 'default'}
                aria-pressed={preferred}
                aria-label={preferred ? `Remove ${career.title} as preferred career` : `Set ${career.title} as preferred career`}
                onClick={() => onTogglePreferred(career.id)}
              >
                <Star className={cn(preferred && 'fill-current')} aria-hidden="true" />
                {preferred ? 'Preferred career' : 'Set as preferred'}
              </Button>
            </DialogFooter>
          </>
        ) : null}
      </DialogContent>
    </Dialog>
  )
}
