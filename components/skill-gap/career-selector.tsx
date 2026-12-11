'use client'

import { ChevronDown, Loader2, Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function CareerSelector({
  options,
  value,
  onChange,
  onAnalyze,
  analyzing,
}: {
  options: { id: string; title: string }[]
  value: string
  onChange: (value: string) => void
  onAnalyze: () => void
  analyzing: boolean
}) {
  return (
    <section
      aria-label="Choose a target career"
      className="flex flex-col gap-4 rounded-xl border bg-card p-5 shadow-xs sm:p-6"
    >
      <div className="flex flex-col gap-1">
        <h2 className="text-base font-semibold tracking-tight text-card-foreground">Target career</h2>
        <p className="text-sm leading-relaxed text-muted-foreground">
          Pick the role you are working towards and we&apos;ll compare it with the skills in your sample profile.
        </p>
      </div>
      <form
        className="flex flex-col gap-3 sm:flex-row sm:items-end"
        onSubmit={(e) => {
          e.preventDefault()
          onAnalyze()
        }}
      >
        <div className="flex flex-1 flex-col gap-2">
          <label htmlFor="target-career" className="text-xs font-medium text-muted-foreground">
            Career role
          </label>
          <div className="relative">
            <select
              id="target-career"
              value={value}
              onChange={(e) => onChange(e.target.value)}
              className="h-10 w-full appearance-none rounded-lg border border-input bg-card pr-10 pl-3 text-sm text-foreground transition-colors outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
            >
              <option value="" disabled>
                Select a target career
              </option>
              {options.map((option) => (
                <option key={option.id} value={option.id}>
                  {option.title}
                </option>
              ))}
            </select>
            <ChevronDown
              className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-muted-foreground"
              aria-hidden="true"
            />
          </div>
        </div>
        <Button type="submit" className="h-10 px-4" disabled={!value || analyzing}>
          {analyzing ? <Loader2 className="animate-spin" aria-hidden="true" /> : <Sparkles aria-hidden="true" />}
          {analyzing ? 'Analyzing…' : 'Analyze skills'}
        </Button>
      </form>
    </section>
  )
}
