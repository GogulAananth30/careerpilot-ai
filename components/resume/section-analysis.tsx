import { CircleAlert, CircleCheck } from 'lucide-react'
import { SampleBadge, SectionCard } from '@/components/shared/section-card'
import { resumeSections } from '@/lib/resume-sample'
import { cn } from '@/lib/utils'

export function SectionAnalysis() {
  const presentCount = resumeSections.filter((s) => s.present).length
  return (
    <SectionCard
      title="Resume Section Analysis"
      description={`${presentCount} of ${resumeSections.length} recommended sections found.`}
      action={<SampleBadge />}
    >
      <ul className="flex flex-col divide-y">
        {resumeSections.map((section) => {
          const Icon = section.present ? CircleCheck : CircleAlert
          return (
            <li key={section.name} className="flex items-start gap-3 py-3 first:pt-0 last:pb-0">
              <Icon
                className={cn('mt-0.5 size-5 shrink-0', section.present ? 'text-success' : 'text-warning-foreground')}
                aria-hidden="true"
              />
              <div className="flex min-w-0 flex-1 flex-col gap-0.5">
                <p className="text-sm font-medium text-foreground">{section.name}</p>
                <p className="text-xs leading-relaxed text-muted-foreground">{section.note}</p>
              </div>
              <span
                className={cn(
                  'shrink-0 rounded-md px-2 py-0.5 text-xs font-medium',
                  section.present ? 'bg-success/10 text-success-foreground' : 'bg-warning/15 text-warning-foreground',
                )}
              >
                {section.present ? 'Present' : 'Missing'}
              </span>
            </li>
          )
        })}
      </ul>
    </SectionCard>
  )
}
