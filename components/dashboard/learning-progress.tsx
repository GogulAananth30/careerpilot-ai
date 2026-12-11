import { Progress, ProgressLabel, ProgressValue } from '@/components/ui/progress'
import { SectionCard } from '@/components/shared/section-card'
import { learningProgress } from '@/lib/sample-data'

export function LearningProgress() {
  const average = Math.round(learningProgress.reduce((s, l) => s + l.progress, 0) / learningProgress.length)

  return (
    <SectionCard
      title="Learning Progress"
      description="Courses suggested to close your skill gaps."
      action={
        <span className="rounded-md bg-secondary px-2 py-1 font-mono text-xs font-semibold text-secondary-foreground">
          {average}% avg
        </span>
      }
    >
      <ul className="flex flex-col gap-5">
        {learningProgress.map((item) => (
          <li key={item.title}>
            <Progress value={item.progress} className="gap-2">
              <div className="flex w-full items-baseline justify-between gap-3">
                <div className="flex flex-col">
                  <ProgressLabel className="text-sm font-medium text-foreground">{item.title}</ProgressLabel>
                  <span className="text-xs text-muted-foreground">{item.modules}</span>
                </div>
                <ProgressValue className="font-mono text-xs font-semibold text-foreground" />
              </div>
            </Progress>
          </li>
        ))}
      </ul>
    </SectionCard>
  )
}
