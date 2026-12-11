'use client'

import { Search, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { cn } from '@/lib/utils'

export type JobFilterState = {
  query: string
  level: string | null
  category: string | null
}

export function FilterGroup({
  label,
  options,
  value,
  onChange,
}: {
  label: string
  options: readonly string[]
  value: string | null
  onChange: (value: string | null) => void
}) {
  return (
    <div className="flex flex-col gap-2" role="group" aria-label={label}>
      <span className="text-xs font-medium text-muted-foreground">{label}</span>
      <div className="flex flex-wrap gap-2">
        {[null, ...options].map((option) => {
          const active = value === option
          return (
            <button
              key={option ?? 'all'}
              type="button"
              aria-pressed={active}
              onClick={() => onChange(option)}
              className={cn(
                'rounded-md border px-3 py-1.5 text-sm font-medium transition-colors focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none',
                active
                  ? 'border-primary bg-primary text-primary-foreground'
                  : 'bg-card text-foreground hover:border-primary/40 hover:bg-secondary',
              )}
            >
              {option ?? 'All'}
            </button>
          )
        })}
      </div>
    </div>
  )
}

export function JobFilters({
  filters,
  levels,
  categories,
  onChange,
  onClear,
}: {
  filters: JobFilterState
  levels: readonly string[]
  categories: readonly string[]
  onChange: (next: JobFilterState) => void
  onClear: () => void
}) {
  const hasFilters = Boolean(filters.query || filters.level || filters.category)

  return (
    <section
      aria-label="Search and filter job roles"
      className="flex flex-col gap-5 rounded-xl border bg-card p-5 shadow-xs sm:p-6"
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
          <label htmlFor="job-search" className="sr-only">
            Search job roles by title or skill
          </label>
          <Input
            id="job-search"
            type="search"
            value={filters.query}
            onChange={(e) => onChange({ ...filters, query: e.target.value })}
            placeholder="Search by job title or skill, e.g. React"
            className="h-10 pl-9"
          />
        </div>
        <Button variant="outline" className="h-10" onClick={onClear} disabled={!hasFilters}>
          <X aria-hidden="true" />
          Clear filters
        </Button>
      </div>
      <div className="flex flex-col gap-5 lg:flex-row lg:gap-10">
        <FilterGroup
          label="Experience level"
          options={levels}
          value={filters.level}
          onChange={(level) => onChange({ ...filters, level })}
        />
        <FilterGroup
          label="Category"
          options={categories}
          value={filters.category}
          onChange={(category) => onChange({ ...filters, category })}
        />
      </div>
    </section>
  )
}
