import Link from 'next/link'
import { ArrowUpRight, Building2, MapPin } from 'lucide-react'
import { SectionCard, SkillChip } from '@/components/shared/section-card'
import { jobMatches, type JobMatch } from '@/lib/sample-data'

function getOverlap(job: JobMatch) {
  const missing = job.requiredSkills.filter((s) => !job.matchingSkills.includes(s))
  const score = Math.round((job.matchingSkills.length / job.requiredSkills.length) * 100)
  return { missing, score }
}

function SkillOverlapBar({ job }: { job: JobMatch }) {
  return (
    <div className="flex gap-1" aria-hidden="true">
      {job.requiredSkills.map((skill) => (
        <span
          key={skill}
          className={
            job.matchingSkills.includes(skill) ? 'h-1.5 flex-1 rounded-full bg-success' : 'h-1.5 flex-1 rounded-full bg-warning/40'
          }
        />
      ))}
    </div>
  )
}

function JobMatchCard({ job }: { job: JobMatch }) {
  const { missing, score } = getOverlap(job)
  return (
    <li className="flex flex-col gap-4 rounded-lg border bg-card p-4 transition-all hover:border-primary/40 hover:shadow-md">
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 flex-col gap-1">
          <h3 className="truncate font-semibold text-foreground">{job.title}</h3>
          <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
            <span className="inline-flex items-center gap-1">
              <Building2 className="size-3.5" aria-hidden="true" />
              {job.company}
            </span>
            <span className="inline-flex items-center gap-1">
              <MapPin className="size-3.5" aria-hidden="true" />
              {job.location}
            </span>
            <span>{job.type}</span>
          </p>
        </div>
        <div className="flex shrink-0 flex-col items-end">
          <span className="font-mono text-xl font-semibold text-primary">{score}%</span>
          <span className="text-xs text-muted-foreground">skill overlap</span>
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <SkillOverlapBar job={job} />
        <p className="sr-only">
          {job.matchingSkills.length} of {job.requiredSkills.length} required skills matched.
        </p>
      </div>

      <dl className="grid grid-cols-1 gap-3 text-sm sm:grid-cols-3">
        <div className="flex flex-col gap-1.5">
          <dt className="text-xs font-medium text-muted-foreground">Required ({job.requiredSkills.length})</dt>
          <dd className="flex flex-wrap gap-1.5">
            {job.requiredSkills.map((s) => (
              <SkillChip key={s}>{s}</SkillChip>
            ))}
          </dd>
        </div>
        <div className="flex flex-col gap-1.5">
          <dt className="text-xs font-medium text-muted-foreground">Matching ({job.matchingSkills.length})</dt>
          <dd className="flex flex-wrap gap-1.5">
            {job.matchingSkills.map((s) => (
              <SkillChip key={s} tone="match">
                {s}
              </SkillChip>
            ))}
          </dd>
        </div>
        <div className="flex flex-col gap-1.5">
          <dt className="text-xs font-medium text-muted-foreground">Missing ({missing.length})</dt>
          <dd className="flex flex-wrap gap-1.5">
            {missing.map((s) => (
              <SkillChip key={s} tone="missing">
                {s}
              </SkillChip>
            ))}
          </dd>
        </div>
      </dl>
    </li>
  )
}

export function JobMatches() {
  return (
    <SectionCard
      title="Recent Job Matches"
      description="Sample roles compared with your skills. Overlap = matching ÷ required skills, not a hiring prediction."
      action={
        <Link href="/job-matching" className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline">
          All matches
          <ArrowUpRight className="size-4" aria-hidden="true" />
        </Link>
      }
    >
      <ul className="flex flex-col gap-3">
        {jobMatches.map((job) => (
          <JobMatchCard key={job.id} job={job} />
        ))}
      </ul>
    </SectionCard>
  )
}
