'use client'

import { useMemo, useRef, useState } from 'react'
import { Target } from 'lucide-react'
import { CareerSelector } from '@/components/skill-gap/career-selector'
import { LearningRoadmap } from '@/components/skill-gap/learning-roadmap'
import { SkillComparison } from '@/components/skill-gap/skill-comparison'
import { SkillPriority } from '@/components/skill-gap/skill-priority'
import { SkillSummary } from '@/components/skill-gap/skill-summary'
import { CAREER_GAP_PROFILES, SAMPLE_USER_SKILLS, getCareerGapProfile } from '@/lib/skill-gap-sample'

const USER_SKILLS = new Set<string>(SAMPLE_USER_SKILLS)
const ANALYSIS_DELAY_MS = 600

function EmptyState() {
  return (
    <section className="flex flex-col items-center gap-4 rounded-xl border border-dashed bg-card px-6 py-14 text-center">
      <span className="flex size-12 items-center justify-center rounded-xl bg-secondary text-secondary-foreground">
        <Target className="size-6" aria-hidden="true" />
      </span>
      <div className="flex flex-col gap-1">
        <h2 className="text-base font-semibold text-foreground">No career selected yet</h2>
        <p className="max-w-md text-sm leading-relaxed text-pretty text-muted-foreground">
          Choose a target career above and select Analyze skills to see the skills you have, the gaps to close and a
          learning roadmap.
        </p>
      </div>
    </section>
  )
}

export function SkillGapAnalysis() {
  const [selectedId, setSelectedId] = useState('')
  const [analyzedId, setAnalyzedId] = useState<string | null>(null)
  const [analyzing, setAnalyzing] = useState(false)
  const [completedIds, setCompletedIds] = useState<Set<string>>(new Set())
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null)

  const profile = analyzedId ? getCareerGapProfile(analyzedId) : undefined

  const comparison = useMemo(() => {
    if (!profile) return null
    const have = profile.required.filter((skill) => USER_SKILLS.has(skill))
    const missing = profile.required.filter((skill) => !USER_SKILLS.has(skill))
    return { have, missing }
  }, [profile])

  function handleAnalyze() {
    if (!selectedId) return
    if (timer.current) clearTimeout(timer.current)
    setAnalyzing(true)
    timer.current = setTimeout(() => {
      setAnalyzedId(selectedId)
      setAnalyzing(false)
    }, ANALYSIS_DELAY_MS)
  }

  function toggleCompleted(id: string) {
    setCompletedIds((current) => {
      const next = new Set(current)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  return (
    <>
      <p className="rounded-lg border border-dashed border-primary/30 bg-secondary px-4 py-2.5 text-sm text-secondary-foreground">
        Demo data: skills, priorities and learning resources on this page are sample data for demonstration. No real
        analysis is performed.
      </p>

      <CareerSelector
        options={CAREER_GAP_PROFILES.map(({ id, title }) => ({ id, title }))}
        value={selectedId}
        onChange={setSelectedId}
        onAnalyze={handleAnalyze}
        analyzing={analyzing}
      />

      <div aria-live="polite" className="sr-only">
        {analyzing ? 'Analyzing skills…' : profile ? `Showing sample skill gap analysis for ${profile.title}` : ''}
      </div>

      {profile && comparison ? (
        <div className={analyzing ? 'flex flex-col gap-6 opacity-60 transition-opacity' : 'flex flex-col gap-6 transition-opacity'}>
          <div className="flex flex-col gap-1">
            <h2 className="text-lg font-semibold tracking-tight text-foreground">{profile.title}</h2>
            <p className="text-sm leading-relaxed text-muted-foreground">{profile.summary}</p>
          </div>
          <SkillSummary
            required={profile.required.length}
            have={comparison.have.length}
            missing={comparison.missing.length}
          />
          <SkillComparison have={comparison.have} missing={comparison.missing} recommended={profile.recommended} />
          <SkillPriority skills={profile.missing} />
          <LearningRoadmap steps={profile.roadmap} completedIds={completedIds} onToggle={toggleCompleted} />
        </div>
      ) : (
        <EmptyState />
      )}
    </>
  )
}
