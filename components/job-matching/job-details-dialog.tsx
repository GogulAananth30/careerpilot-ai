'use client'

import { Building2, Lightbulb, MapPin } from 'lucide-react'
import { SampleBadge } from '@/components/shared/section-card'
import { Button } from '@/components/ui/button'
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { getSkillOverlap, type JobRole } from '@/lib/job-matching-sample'
import { SkillList, SkillOverlapBar } from './job-role-card'

export function JobDetailsDialog({ job, onOpenChange }: { job: JobRole | null; onOpenChange: (open: boolean) => void }) {
  const overlap = job ? getSkillOverlap(job) : null

  return (
    <Dialog open={job !== null} onOpenChange={onOpenChange}>
      <DialogContent>
        {job && overlap ? (
          <>
            <DialogHeader>
              <div className="flex flex-wrap items-center gap-2">
                <SampleBadge />
                <span className="rounded-md bg-muted px-2 py-0.5 text-xs font-medium text-foreground/80">{job.level}</span>
                <span className="rounded-md bg-muted px-2 py-0.5 text-xs font-medium text-foreground/80">{job.category}</span>
              </div>
              <DialogTitle>{job.title}</DialogTitle>
              <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
                <span className="inline-flex items-center gap-1">
                  <Building2 className="size-3.5" aria-hidden="true" />
                  {job.company}
                </span>
                <span className="inline-flex items-center gap-1">
                  <MapPin className="size-3.5" aria-hidden="true" />
                  {job.location}
                </span>
              </p>
            </DialogHeader>

            <section className="flex flex-col gap-2" aria-labelledby="role-description">
              <h3 id="role-description" className="text-sm font-semibold text-foreground">
                Role description
              </h3>
              <DialogDescription>{job.description}</DialogDescription>
            </section>

            <section className="flex flex-col gap-3 rounded-lg border bg-muted/40 p-4" aria-label="Skill overlap">
              <div className="flex items-end justify-between gap-3">
                <span className="text-sm font-medium text-foreground">Skill overlap</span>
                <span className="font-mono text-xl font-semibold text-primary">{overlap.score}%</span>
              </div>
              <SkillOverlapBar required={job.requiredSkills} matching={overlap.matching} />
              <p className="font-mono text-xs text-muted-foreground">
                {overlap.matching.length} / {job.requiredSkills.length} × 100 = {overlap.score}%
              </p>
            </section>

            <dl className="flex flex-col gap-4 text-sm">
              <SkillList label="Required skills" skills={job.requiredSkills} />
              <SkillList label="Skills you already have" skills={overlap.matching} tone="match" />
              <SkillList label="Missing skills" skills={overlap.missing} tone="missing" />
            </dl>

            <section className="flex flex-col gap-3" aria-labelledby="match-suggestions">
              <h3 id="match-suggestions" className="text-sm font-semibold text-foreground">
                Suggestions to improve this match
              </h3>
              <ul className="flex flex-col gap-2">
                {job.suggestions.map((s) => (
                  <li key={s} className="flex gap-3 rounded-lg border bg-card p-3">
                    <Lightbulb className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                    <span className="leading-relaxed text-foreground/90">{s}</span>
                  </li>
                ))}
              </ul>
            </section>

            <p className="text-xs leading-relaxed text-muted-foreground">
              This score reflects skill overlap only. It does not represent the probability of getting hired.
            </p>

            <DialogFooter>
              <DialogClose render={<Button variant="outline" />}>Close</DialogClose>
            </DialogFooter>
          </>
        ) : null}
      </DialogContent>
    </Dialog>
  )
}
