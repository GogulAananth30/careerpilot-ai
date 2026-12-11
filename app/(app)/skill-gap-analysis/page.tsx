import type { Metadata } from 'next'
import { SkillGapAnalysis } from '@/components/skill-gap/skill-gap-analysis'

export const metadata: Metadata = { title: 'Skill Gap Analysis' }

export default function SkillGapAnalysisPage() {
  return (
    <>
      <div className="flex flex-col gap-1">
        <h2 className="text-2xl font-bold tracking-tight text-balance text-foreground sm:text-3xl">Skill Gap Analysis</h2>
        <p className="text-sm leading-relaxed text-pretty text-muted-foreground sm:text-base">
          Identify the skills you need to develop to reach your target career.
        </p>
      </div>
      <SkillGapAnalysis />
    </>
  )
}
