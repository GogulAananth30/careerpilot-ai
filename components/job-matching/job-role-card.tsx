import { Building2, MapPin } from 'lucide-react'
import { SampleBadge, SkillChip } from '@/components/shared/section-card'
import { Button } from '@/components/ui/button'
import { getSkillOverlap, STRONG_MATCH_THRESHOLD, type JobRole } from '@/lib/job-matching-sample'

export function SkillOverlapBar({ required, matching }: { required: string[]; matching: string[] }) {
  return (
    <div className="flex gap-1" aria-hidden="true">
      {required.map((skill) => (
        <span
          key={skill}
          className={matching.includes(skill) ? 'h-1.5 flex-1 rounded-full bg-success' : 'h-1.5 flex-1 rounded-full bg-warning/40'}
        />
      ))}
    </div>
  )
}

export function SkillList({ label, skills, tone }: { label: string; skills: string[]; tone?: 'match' | 'missing' }) {
  return (
    <div className="flex flex-col gap-1.5">
      <dt className="text-xs font-medium text-muted-foreground">
        {label} ({skills.length})
      </dt>
      <dd className="flex flex-wrap gap-1.5">
        {skills.length === 0 ? (
          <span className="text-xs text-muted-foreground">None</span>
        ) : (
          skills.map((s) => (
            <SkillChip key={s} tone={tone}>
              {s}
            </SkillChip>
          ))
        )}
      </dd>
    </div>
  )
}

export function JobRoleCard({ job, onViewDetails }: { job: JobRole; onViewDetails: (job: JobRole) => void }) {
  const { matching, missing, score } = getSkillOverlap(job)
  const strong = score >= STRONG_MATCH_THRESHOLD

  return (
    <li className="flex flex-col gap-4 rounded-xl border bg-card p-5 shadow-xs transition-all hover:border-primary/40 hover:shadow-md">
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 flex-col gap-1.5">
          <h3 className="font-semibold text-foreground text-balance">{job.title}</h3>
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
        </div>
        <div className="flex shrink-0 flex-col items-end">
          <span className="font-mono text-2xl font-semibold text-primary">{score}%</span>
          <span className="text-xs text-muted-foreground">skill overlap</span>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <span className="rounded-md bg-muted px-2 py-0.5 text-xs font-medium text-foreground/80">{job.level}</span>
        <span className="rounded-md bg-muted px-2 py-0.5 text-xs font-medium text-foreground/80">{job.category}</span>
        {strong ? (
          <span className="rounded-md bg-success/10 px-2 py-0.5 text-xs font-medium text-success-foreground">Strong match</span>
        ) : null}
        <SampleBadge className="ml-auto" />
      </div>

      <div className="flex flex-col gap-2">
        <SkillOverlapBar required={job.requiredSkills} matching={matching} />
        <p className="sr-only">
          {matching.length} of {job.requiredSkills.length} required skills matched.
        </p>
      </div>

      <dl className="flex flex-col gap-3 text-sm">
        <SkillList label="Required skills" skills={job.requiredSkills} />
        <SkillList label="Matching skills" skills={matching} tone="match" />
        <SkillList label="Missing skills" skills={missing} tone="missing" />
      </dl>

      <div className="mt-auto flex items-center justify-between gap-3 border-t pt-4">
        <span className="text-xs text-muted-foreground">
          <span className="font-mono font-medium text-foreground">
            {matching.length}/{job.requiredSkills.length}
          </span>{' '}
          required skills in your profile
        </span>
        <Button variant="outline" onClick={() => onViewDetails(job)}>
          View details
          <span className="sr-only"> for {job.title}</span>
        </Button>
      </div>
    </li>
  )
}
