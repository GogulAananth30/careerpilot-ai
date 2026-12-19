'use client'

import { useEffect, useRef, useState } from 'react'
import { getDocument, GlobalWorkerOptions, type PDFDocumentLoadingTask } from 'pdfjs-dist'
import { FileSearch } from 'lucide-react'
import { UploadDropzone } from './upload-dropzone'
import { ResumeOverview } from './resume-overview'
import { SkillsAnalysis } from './skills-analysis'
import { SectionAnalysis } from './section-analysis'
import { ImprovementSuggestions } from './improvement-suggestions'

const SAMPLE_FILE_NAME = 'sample-resume-aarav-sharma.pdf'
const PDF_WORKER_URL = new URL('pdfjs-dist/build/pdf.worker.min.mjs', import.meta.url).toString()
GlobalWorkerOptions.workerSrc = PDF_WORKER_URL

type Status = 'idle' | 'extracting' | 'success' | 'error'

type ExtractionResult = {
  fileName: string
  fileSize: number
  pageCount: number
  text: string
}

function formatBytes(bytes: number) {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`
}

function extractionErrorMessage(error: unknown) {
  const pdfError = error as { name?: string; message?: string }
  const errorText = `${pdfError?.name ?? ''} ${pdfError?.message ?? ''}`.toLowerCase()

  if (errorText.includes('password')) {
    return 'This PDF is password-protected. Password-protected PDFs are not supported in Phase 1.'
  }
  if (errorText.includes('invalidpdf') || errorText.includes('missingpdf') || errorText.includes('invalid pdf')) {
    return 'This file is not a valid or readable PDF.'
  }
  return 'The PDF could not be read. Please try another text-based PDF.'
}

export function ResumeAnalyzer() {
  const [file, setFile] = useState<File | null>(null)
  const [status, setStatus] = useState<Status>('idle')
  const [error, setError] = useState<string | null>(null)
  const [extraction, setExtraction] = useState<ExtractionResult | null>(null)
  const [showSample, setShowSample] = useState(false)
  const loadingTask = useRef<PDFDocumentLoadingTask | null>(null)
  const extractionId = useRef(0)

  useEffect(
    () => () => {
      extractionId.current += 1
      void loadingTask.current?.destroy()
    },
    [],
  )

  async function extractPdf(nextFile: File) {
    const currentExtractionId = ++extractionId.current
    setStatus('extracting')
    setError(null)
    setExtraction(null)
    setShowSample(false)

    try {
      const data = await nextFile.arrayBuffer()
      if (currentExtractionId !== extractionId.current) return

      const task = getDocument({ data })
      loadingTask.current = task
      const document = await task.promise
      const pageCount = document.numPages
      const pages: string[] = []

      for (let pageNumber = 1; pageNumber <= pageCount; pageNumber += 1) {
        const page = await document.getPage(pageNumber)
        const textContent = await page.getTextContent()
        const pageText = textContent.items
          .map((item) => ('str' in item ? item.str : ''))
          .join('')
          .trim()
        pages.push(`--- Page ${pageNumber} ---\n\n${pageText}`)
        page.cleanup()
      }

      document.cleanup()
      await task.destroy()
      loadingTask.current = null
      if (currentExtractionId !== extractionId.current) return

      const text = pages.join('\n\n')
      if (!text.replace(/--- Page \d+ ---/g, '').trim()) {
        throw new Error('EMPTY_OR_SCANNED_PDF')
      }

      setExtraction({ fileName: nextFile.name, fileSize: nextFile.size, pageCount, text })
      setStatus('success')
    } catch (extractionFailure) {
      if (currentExtractionId !== extractionId.current) return
      void loadingTask.current?.destroy()
      loadingTask.current = null
      setExtraction(null)
      setError(
        extractionFailure instanceof Error && extractionFailure.message === 'EMPTY_OR_SCANNED_PDF'
          ? 'No extractable text was found. This PDF may be empty or scanned/image-only. OCR is not supported in Phase 1.'
          : extractionErrorMessage(extractionFailure),
      )
      setStatus('error')
    }
  }

  function handleFileChange(next: File | null) {
    extractionId.current += 1
    void loadingTask.current?.destroy()
    loadingTask.current = null
    setFile(next)
    setStatus('idle')
    setError(null)
    setExtraction(null)
    setShowSample(false)
  }

  function loadSample() {
    extractionId.current += 1
    void loadingTask.current?.destroy()
    loadingTask.current = null
    setError(null)
    setExtraction(null)
    setShowSample(true)
    setStatus('success')
  }

  return (
    <>
      <UploadDropzone
        file={file}
        onFileChange={handleFileChange}
        onAnalyze={() => file && void extractPdf(file)}
        onLoadSample={loadSample}
        analyzing={status === 'extracting'}
      />

      <div aria-live="polite" aria-atomic="true" className="sr-only">
        {status === 'extracting'
          ? 'Reading PDF and extracting text.'
          : status === 'success' && extraction
            ? `PDF text extraction complete. ${extraction.pageCount} pages read.`
            : status === 'success' && showSample
              ? 'Sample analysis ready. This is demonstration data.'
              : status === 'error'
                ? error
                : ''}
      </div>

      {status === 'success' && extraction ? (
        <section className="flex flex-col gap-4 rounded-xl border bg-card p-5 shadow-xs sm:p-6" aria-labelledby="extraction-heading">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="flex min-w-0 flex-col gap-1">
              <h2 id="extraction-heading" className="text-base font-semibold tracking-tight text-foreground">
                Extracted resume text
              </h2>
              <p className="truncate text-sm text-muted-foreground">{extraction.fileName}</p>
              <p className="text-xs font-medium text-success-foreground">Extraction complete</p>
            </div>
            <div className="flex shrink-0 flex-wrap gap-2 text-xs text-muted-foreground">
              <span>{formatBytes(extraction.fileSize)}</span>
              <span aria-hidden="true">·</span>
              <span>{extraction.pageCount} pages</span>
            </div>
          </div>
          <details>
            <summary className="cursor-pointer text-sm font-medium text-primary">View extracted text</summary>
            <pre className="mt-3 max-h-96 overflow-auto whitespace-pre-wrap rounded-lg border bg-muted/40 p-4 text-sm leading-relaxed text-foreground">
              {extraction.text}
            </pre>
          </details>
        </section>
      ) : status === 'success' && showSample ? (
        <>
          <p className="rounded-lg border border-dashed border-primary/30 bg-secondary px-4 py-3 text-sm leading-relaxed text-secondary-foreground">
            Demo data: the results below are sample output for demonstration. No PDF was read or uploaded.
          </p>
          <ResumeOverview fileName={SAMPLE_FILE_NAME} />
          <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
            <SkillsAnalysis />
            <SectionAnalysis />
          </div>
          <ImprovementSuggestions />
        </>
      ) : (
        <section
          className="flex flex-col items-center gap-3 rounded-xl border border-dashed bg-card px-6 py-14 text-center shadow-xs"
          aria-busy={status === 'extracting'}
          aria-live={status === 'error' ? 'assertive' : undefined}
        >
          <span className="flex size-12 items-center justify-center rounded-xl bg-secondary text-secondary-foreground">
            <FileSearch className="size-6" aria-hidden="true" />
          </span>
          <h2 className="text-base font-semibold text-foreground">
            {status === 'extracting' ? 'Reading your PDF…' : status === 'error' ? 'PDF extraction failed' : 'No analysis yet'}
          </h2>
          <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
            {status === 'extracting'
              ? 'Extracting text from every page in your browser.'
              : status === 'error'
                ? error
                : 'Upload a PDF and select Analyze resume, or try the sample analysis to see the score, skills, section checks and suggestions.'}
          </p>
        </section>
      )}
    </>
  )
}
