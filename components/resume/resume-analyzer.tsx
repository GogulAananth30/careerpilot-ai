'use client'

import { useEffect, useRef, useState } from 'react'
import { FileSearch } from 'lucide-react'
import { UploadDropzone } from './upload-dropzone'
import { ResumeOverview } from './resume-overview'
import { SkillsAnalysis } from './skills-analysis'
import { SectionAnalysis } from './section-analysis'
import { ImprovementSuggestions } from './improvement-suggestions'

const SAMPLE_FILE_NAME = 'sample-resume-aarav-sharma.pdf'
const SIMULATED_ANALYSIS_MS = 1400

type Status = 'idle' | 'analyzing' | 'done'

export function ResumeAnalyzer() {
  const [file, setFile] = useState<File | null>(null)
  const [status, setStatus] = useState<Status>('idle')
  const [analyzedName, setAnalyzedName] = useState('')
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current)
  }, [])

  function runAnalysis(name: string) {
    setStatus('analyzing')
    timer.current = setTimeout(() => {
      setAnalyzedName(name)
      setStatus('done')
    }, SIMULATED_ANALYSIS_MS)
  }

  function handleFileChange(next: File | null) {
    setFile(next)
    if (!next) setStatus('idle')
  }

  return (
    <>
      <UploadDropzone
        file={file}
        onFileChange={handleFileChange}
        onAnalyze={() => file && runAnalysis(file.name)}
        onLoadSample={() => runAnalysis(SAMPLE_FILE_NAME)}
        analyzing={status === 'analyzing'}
      />

      <div aria-live="polite" className="sr-only">
        {status === 'analyzing' ? 'Analyzing resume' : status === 'done' ? 'Sample analysis ready' : ''}
      </div>

      {status === 'done' ? (
        <>
          <p className="rounded-lg border border-dashed border-primary/30 bg-secondary px-4 py-3 text-sm leading-relaxed text-secondary-foreground">
            Demo data: the results below are sample output for demonstration. Your file was not read or uploaded.
          </p>
          <ResumeOverview fileName={analyzedName} />
          <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
            <SkillsAnalysis />
            <SectionAnalysis />
          </div>
          <ImprovementSuggestions />
        </>
      ) : (
        <section className="flex flex-col items-center gap-3 rounded-xl border border-dashed bg-card px-6 py-14 text-center shadow-xs">
          <span className="flex size-12 items-center justify-center rounded-xl bg-secondary text-secondary-foreground">
            <FileSearch className="size-6" aria-hidden="true" />
          </span>
          <h2 className="text-base font-semibold text-foreground">
            {status === 'analyzing' ? 'Analyzing your resume…' : 'No analysis yet'}
          </h2>
          <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
            {status === 'analyzing'
              ? 'Checking skills, sections and structure.'
              : 'Upload a PDF and select Analyze resume, or try the sample analysis to see the score, skills, section checks and suggestions.'}
          </p>
        </section>
      )}
    </>
  )
}
