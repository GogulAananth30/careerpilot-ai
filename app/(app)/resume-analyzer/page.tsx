import type { Metadata } from 'next'
import { ResumeAnalyzer } from '@/components/resume/resume-analyzer'

export const metadata: Metadata = { title: 'Resume Analyzer' }

export default function ResumeAnalyzerPage() {
  return (
    <>
      <div className="flex flex-col gap-1">
        <h2 className="text-2xl font-bold tracking-tight text-balance text-foreground sm:text-3xl">Resume Analyzer</h2>
        <p className="text-sm leading-relaxed text-pretty text-muted-foreground sm:text-base">
          Upload your resume to analyze your skills, experience and career readiness.
        </p>
      </div>
      <ResumeAnalyzer />
    </>
  )
}
