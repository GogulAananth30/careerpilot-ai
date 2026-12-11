'use client'

import { useMemo, useState } from 'react'
import { Compass, Search, Star, X } from 'lucide-react'
import { CareerCard } from '@/components/career-recommendations/career-card'
import { CareerComparison } from '@/components/career-recommendations/career-comparison'
import { CareerDetailsDialog } from '@/components/career-recommendations/career-details-dialog'
import { ProfileSummary } from '@/components/career-recommendations/profile-summary'
import { RecommendationExplanation } from '@/components/career-recommendations/recommendation-explanation'
import { FilterGroup } from '@/components/job-matching/job-filters'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  CAREER_CATEGORIES,
  CAREER_RECOMMENDATIONS,
  type CareerRecommendation,
} from '@/lib/career-recommendations-sample'

export function CareerRecommendations() {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState<string | null>(null)
  const [preferredId, setPreferredId] = useState<string | null>(null)
  const [detailsCareer, setDetailsCareer] = useState<CareerRecommendation | null>(null)

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return CAREER_RECOMMENDATIONS.filter((career) => {
      if (category && career.category !== category) return false
      if (!q) return true
      return (
        career.title.toLowerCase().includes(q) ||
        career.requiredSkills.some((skill) => skill.toLowerCase().includes(q)) ||
        career.additionalSkills.some((skill) => skill.toLowerCase().includes(q)) ||
        career.description.toLowerCase().includes(q) ||
        career.category.toLowerCase().includes(q)
      )
    })
  }, [query, category])

  const preferred = CAREER_RECOMMENDATIONS.find((c) => c.id === preferredId) ?? null
  const hasFilters = Boolean(query || category)

  function togglePreferred(id: string) {
    setPreferredId((current) => (current === id ? null : id))
  }

  function clearFilters() {
    setQuery('')
    setCategory(null)
  }

  return (
    <>
      <p className="rounded-lg border border-dashed border-primary/30 bg-secondary px-4 py-2.5 text-sm text-secondary-foreground">
        Demo data: the profile, recommendations and roadmaps on this page are sample data for demonstration. No real AI
        recommendations are generated.
      </p>

      <ProfileSummary />

      <section
        aria-label="Search and filter careers"
        className="flex flex-col gap-5 rounded-xl border bg-card p-5 shadow-xs sm:p-6"
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search
              className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
              aria-hidden="true"
            />
            <label htmlFor="career-search" className="sr-only">
              Search careers by title, skill, description or category
            </label>
            <Input
              id="career-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by career or skill, e.g. SQL"
              className="h-10 pl-9"
            />
          </div>
          <Button variant="outline" className="h-10" onClick={clearFilters} disabled={!hasFilters}>
            <X aria-hidden="true" />
            Clear filters
          </Button>
        </div>
        <FilterGroup label="Category" options={CAREER_CATEGORIES} value={category} onChange={setCategory} />
      </section>

      <div
        className="flex flex-wrap items-center justify-between gap-3 rounded-xl border bg-card px-5 py-4 shadow-xs"
        aria-live="polite"
      >
        <div className="flex items-center gap-3">
          <span className="flex size-9 items-center justify-center rounded-lg bg-secondary text-secondary-foreground">
            <Star className={preferred ? 'size-4 fill-current' : 'size-4'} aria-hidden="true" />
          </span>
          <div className="flex flex-col">
            <span className="text-xs font-medium text-muted-foreground">Preferred career</span>
            <span className="text-sm font-semibold text-foreground">
              {preferred ? preferred.title : 'None selected yet'}
            </span>
          </div>
        </div>
        {preferred ? (
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setPreferredId(null)}
            aria-label={`Clear preferred career selection for ${preferred.title}`}
          >
            Clear selection
          </Button>
        ) : (
          <span className="text-xs text-muted-foreground">Select Set as preferred on any career card.</span>
        )}
      </div>

      <section className="flex flex-col gap-4" aria-labelledby="career-list-heading">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <h2 id="career-list-heading" className="text-base font-semibold tracking-tight text-foreground">
            Recommended Careers
          </h2>
          <span className="text-xs text-muted-foreground" aria-live="polite">
            {filtered.length} of {CAREER_RECOMMENDATIONS.length} sample careers
          </span>
        </div>
        {filtered.length === 0 ? (
          <div className="flex flex-col items-center gap-4 rounded-xl border border-dashed bg-card px-6 py-12 text-center">
            <span className="flex size-12 items-center justify-center rounded-xl bg-secondary text-secondary-foreground">
              <Compass className="size-6" aria-hidden="true" />
            </span>
            <div className="flex flex-col gap-1">
              <h3 className="text-base font-semibold text-foreground">No matching careers</h3>
              <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
                Try a different search term or category.
              </p>
            </div>
            <Button variant="outline" onClick={clearFilters}>
              Clear filters
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            {filtered.map((career) => (
              <CareerCard
                key={career.id}
                career={career}
                preferred={career.id === preferredId}
                onViewDetails={setDetailsCareer}
                onTogglePreferred={togglePreferred}
              />
            ))}
          </div>
        )}
      </section>

      <RecommendationExplanation careers={filtered} />
      <CareerComparison careers={filtered} preferredId={preferredId} />

      <CareerDetailsDialog
        career={detailsCareer}
        preferred={detailsCareer?.id === preferredId}
        onOpenChange={(open) => !open && setDetailsCareer(null)}
        onTogglePreferred={togglePreferred}
      />
    </>
  )
}
