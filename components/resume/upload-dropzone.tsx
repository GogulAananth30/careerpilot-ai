'use client'

import { useId, useRef, useState } from 'react'
import { CloudUpload, FileText, LoaderCircle, Sparkles, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { MAX_RESUME_BYTES } from '@/lib/resume-sample'
import { cn } from '@/lib/utils'

function formatBytes(bytes: number) {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`
}

function isPdf(file: File) {
  return file.type === 'application/pdf' || file.name.toLowerCase().endsWith('.pdf')
}

export function UploadDropzone({
  file,
  onFileChange,
  onAnalyze,
  onLoadSample,
  analyzing,
}: {
  file: File | null
  onFileChange: (file: File | null) => void
  onAnalyze: () => void
  onLoadSample: () => void
  analyzing: boolean
}) {
  const inputRef = useRef<HTMLInputElement>(null)
  const [dragging, setDragging] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const errorId = useId()

  function accept(candidate: File | undefined) {
    if (!candidate) return
    if (!isPdf(candidate)) {
      setError('Only PDF files are supported.')
      return
    }
    if (candidate.size > MAX_RESUME_BYTES) {
      setError(`File is larger than ${formatBytes(MAX_RESUME_BYTES)}.`)
      return
    }
    setError(null)
    onFileChange(candidate)
  }

  function clear() {
    onFileChange(null)
    setError(null)
    if (inputRef.current) inputRef.current.value = ''
  }

  return (
    <section className="flex flex-col gap-5 rounded-xl border bg-card p-5 shadow-xs sm:p-6" aria-labelledby="upload-heading">
      <header className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex flex-col gap-1">
          <h2 id="upload-heading" className="text-base font-semibold tracking-tight text-card-foreground">
            Upload resume
          </h2>
          <p className="text-sm leading-relaxed text-muted-foreground">
            PDF only, up to {formatBytes(MAX_RESUME_BYTES)}. Files stay in your browser in this prototype.
          </p>
        </div>
        <Button variant="ghost" size="sm" onClick={onLoadSample} disabled={analyzing} className="text-primary">
          <Sparkles aria-hidden="true" />
          Try sample analysis
        </Button>
      </header>

      <div
        aria-busy={analyzing}
        onDragOver={(e) => {
          e.preventDefault()
          setDragging(true)
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => {
          e.preventDefault()
          setDragging(false)
          accept(e.dataTransfer.files?.[0])
        }}
        className={cn(
          'flex flex-col items-center gap-4 rounded-xl border-2 border-dashed px-6 py-12 text-center transition-colors',
          dragging ? 'border-primary bg-secondary' : 'border-border bg-muted/40 hover:border-primary/40',
          error && 'border-destructive/60',
        )}
      >
        <span className="flex size-14 items-center justify-center rounded-xl bg-secondary text-secondary-foreground">
          <CloudUpload className="size-7" aria-hidden="true" />
        </span>
        <div className="flex flex-col gap-1">
          <p className="text-base font-semibold text-foreground">
            {dragging ? 'Drop your resume here' : 'Drag and drop your resume'}
          </p>
          <p className="text-sm leading-relaxed text-muted-foreground">or browse to choose a PDF from your device</p>
        </div>
        <input
          ref={inputRef}
          type="file"
          accept="application/pdf,.pdf"
          className="sr-only"
          tabIndex={-1}
          aria-hidden="true"
          onChange={(e) => accept(e.target.files?.[0])}
        />
        <Button
          variant="outline"
          className="bg-card"
          onClick={() => inputRef.current?.click()}
          disabled={analyzing}
          aria-describedby={error ? errorId : undefined}
        >
          Browse files
        </Button>
        {error ? (
          <p id={errorId} role="alert" className="text-sm font-medium text-destructive">
            {error}
          </p>
        ) : null}
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        {file ? (
          <div className="flex min-w-0 items-center gap-3 rounded-lg border bg-background px-3 py-2">
            <FileText className="size-5 shrink-0 text-primary" aria-hidden="true" />
            <div className="flex min-w-0 flex-col">
              <p className="truncate text-sm font-medium text-foreground">{file.name}</p>
              <p className="font-mono text-xs text-muted-foreground">{formatBytes(file.size)}</p>
            </div>
            <Button variant="ghost" size="icon-sm" onClick={clear} disabled={analyzing} aria-label={`Remove ${file.name}`}>
              <X aria-hidden="true" />
            </Button>
          </div>
        ) : (
          <p className="text-sm text-muted-foreground" aria-live="polite">
            No file selected
          </p>
        )}
        <Button onClick={onAnalyze} disabled={!file || analyzing} className="h-9 px-4">
          {analyzing ? <LoaderCircle className="animate-spin" aria-hidden="true" /> : <Sparkles aria-hidden="true" />}
          {analyzing ? 'Analyzing…' : 'Analyze resume'}
        </Button>
      </div>
    </section>
  )
}
