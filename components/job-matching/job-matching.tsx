'use client'

import { useMemo, useState } from 'react'
import { SearchX } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  experienceLevels,
  getSkillOverlap,
  jobCategories,
  jobRoles,
  STRONG_MATCH_THRESHOLD,
  type JobRole,
} from '@/lib/job-matching-sample'
import { JobDetailsDialog } from './job-details-dialog'
import { JobFilters, type JobFilterState } from './job-filters'
import { JobRoleCard } from './job-role-card'
import { MatchSummary } from './match-summary'
import { ScoreExplanation } from './score-explanation'

const emptyFilters: JobFilterState = { query: '', level: null, category: null }

function matchesFilters(job: JobRole, { query, level, category }: JobFilterState) {
  if (level && job.level !== level) return false
  if (category && job.category !== category) return false
  const q = query.trim().toLowerCase()
  if (!q) return true
  return job.title.toLowerCase().includes(q) || job.requiredSkills.some((s) => s.toLowerCase().includes(q))
}

export function JobMatching() {
  const [filters, setFilters] = useState<JobFilterState>(emptyFilters)
  const [selected, setSelected] = useState<JobRole | null>(null)

  const results = useMemo(
    () =>
      jobRoles
        .filter((job) => matchesFilters(job, filters))
        .map((job) => ({ job, score: getSkillOverlap(job).score }))
        .sort((a, b) => b.score - a.score),
    [filters],
  )

  const strong = results.filter((r) => r.score >= STRONG_MATCH_THRESHOLD).length
  const average = results.length ? Math.round(results.reduce((sum, r) => sum + r.score, 0) / results.length) : null
  const clear = () => setFilters(emptyFilters)

  return (
    <>
      <p className="rounded-lg border border-dashed border-primary/30 bg-secondary px-4 py-2.5 text-sm text-secondary-foreground">
        Demo data: all roles, companies and scores below are sample data for demonstration. No job portals are connected.
      </p>

      <JobFilters filters={filters} levels={experienceLevels} categories={jobCategories} onChange={setFilters} onClear={clear} />

      <MatchSummary total={results.length} strong={strong} averageOverlap={average} threshold={STRONG_MATCH_THRESHOLD} />

      <section className="flex flex-col gap-4" aria-labelledby="matches-heading">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 id="matches-heading" className="text-base font-semibold tracking-tight text-foreground">
            Job Matches
          </h2>
          <p className="text-sm text-muted-foreground" aria-live="polite">
            {results.length} of {jobRoles.length} sample roles · sorted by skill overlap
          </p>
        </div>

        {results.length > 0 ? (
          <ul className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            {results.map(({ job }) => (
              <JobRoleCard key={job.id} job={job} onViewDetails={setSelected} />
            ))}
          </ul>
        ) : (
          <div className="flex flex-col items-center gap-4 rounded-xl border border-dashed bg-card px-6 py-14 text-center">
            <span className="flex size-12 items-center justify-center rounded-xl bg-secondary text-secondary-foreground">
              <SearchX className="size-6" aria-hidden="true" />
            </span>
            <div className="flex max-w-sm flex-col gap-1.5">
              <h3 className="font-semibold text-foreground">No matching roles</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                No sample roles fit your search and filters. Try a different skill or clear the filters.
              </p>
            </div>
            <Button variant="outline" onClick={clear}>
              Clear filters
            </Button>
          </div>
        )}
      </section>

      <ScoreExplanation />

      <JobDetailsDialog job={selected} onOpenChange={(open) => !open && setSelected(null)} />
    </>
  )
}
