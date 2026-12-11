'use client'

import { BookOpen, Check, Clock, RotateCcw } from 'lucide-react'
import { SampleBadge, SectionCard } from '@/components/shared/section-card'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import type { RoadmapStep } from '@/lib/skill-gap-sample'
import { cn } from '@/lib/utils'

function RoadmapItem({
  step,
  completed,
  isLast,
  onToggle,
}: {
  step: RoadmapStep
  completed: boolean
  isLast: boolean
  onToggle: () => void
}) {
  const progress = completed ? 100 : step.initialProgress

  return (
    <li className="flex gap-4">
      <div className="flex flex-col items-center">
        <span
          className={cn(
            'flex size-8 shrink-0 items-center justify-center rounded-full border-2 text-xs font-semibold transition-colors',
            completed ? 'border-success bg-success text-card' : 'border-primary/40 bg-card text-primary',
          )}
          aria-hidden="true"
        >
          {completed ? <Check className="size-4" /> : <BookOpen className="size-4" />}
        </span>
        {!isLast ? <span className="w-px flex-1 bg-border" aria-hidden="true" /> : null}
      </div>

      <article className={cn('mb-6 flex flex-1 flex-col gap-4 rounded-lg border bg-background/60 p-4 sm:p-5', isLast && 'mb-0')}>
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="flex flex-col gap-1">
            <span className="text-xs font-medium tracking-wide text-primary uppercase">{step.stage}</span>
            <h3 className="text-base font-semibold text-foreground">{step.skill}</h3>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-md bg-muted px-2 py-1 text-xs font-medium text-muted-foreground">
            <Clock className="size-3.5" aria-hidden="true" />
            {step.duration}
          </span>
        </div>

        <p className="text-sm leading-relaxed text-muted-foreground">{step.description}</p>

        <p className="inline-flex items-center gap-2 self-start rounded-md border border-dashed border-primary/30 bg-secondary px-2.5 py-1 text-xs text-secondary-foreground">
          <BookOpen className="size-3.5 shrink-0" aria-hidden="true" />
          {step.resource}
        </p>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-6">
          <div className="flex flex-1 flex-col gap-1.5">
            <div className="flex items-center justify-between text-xs">
              <span className="font-medium text-muted-foreground">Learning progress</span>
              <span className="font-mono text-foreground">{progress}%</span>
            </div>
            <Progress
              value={progress}
              aria-label={`${step.skill} progress`}
              className={cn(completed && '[&_[data-slot=progress-indicator]]:bg-success')}
            />
          </div>
          <Button
            variant={completed ? 'outline' : 'default'}
            size="sm"
            onClick={onToggle}
            aria-pressed={completed}
            className="shrink-0"
          >
            {completed ? <RotateCcw aria-hidden="true" /> : <Check aria-hidden="true" />}
            {completed ? 'Mark as in progress' : 'Mark as completed'}
          </Button>
        </div>
      </article>
    </li>
  )
}

export function LearningRoadmap({
  steps,
  completedIds,
  onToggle,
}: {
  steps: RoadmapStep[]
  completedIds: Set<string>
  onToggle: (id: string) => void
}) {
  const completedCount = steps.filter((step) => completedIds.has(step.id)).length

  return (
    <SectionCard
      title="Learning Roadmap"
      description={`${completedCount} of ${steps.length} stages completed. Resources below are demo content, not real courses.`}
      action={<SampleBadge />}
    >
      <ol className="flex flex-col">
        {steps.map((step, index) => (
          <RoadmapItem
            key={step.id}
            step={step}
            completed={completedIds.has(step.id)}
            isLast={index === steps.length - 1}
            onToggle={() => onToggle(step.id)}
          />
        ))}
      </ol>
    </SectionCard>
  )
}
