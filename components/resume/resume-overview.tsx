import { Briefcase, FolderGit2, GraduationCap, Layers } from 'lucide-react'
import { SampleBadge } from '@/components/shared/section-card'
import { Progress } from '@/components/ui/progress'
import { resumeOverview as o } from '@/lib/resume-sample'

const facts = [
  { label: 'Skills Identified', value: String(o.skillsCount), detail: 'Across 4 categories', icon: Layers },
  { label: 'Education', value: o.education.degree, detail: `${o.education.institution} · ${o.education.detail}`, icon: GraduationCap },
  { label: 'Projects Identified', value: String(o.projectsCount), detail: o.projectsDetail, icon: FolderGit2 },
  { label: 'Experience', value: o.experience.value, detail: o.experience.detail, icon: Briefcase },
]

export function ResumeOverview({ fileName }: { fileName: string }) {
  return (
    <section className="flex flex-col gap-4" aria-labelledby="overview-heading">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-col gap-1">
          <h2 id="overview-heading" className="text-base font-semibold tracking-tight text-foreground">
            Resume Overview
          </h2>
          <p className="truncate text-sm text-muted-foreground">Results for {fileName}</p>
        </div>
        <SampleBadge />
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <div className="flex flex-col gap-4 rounded-xl border bg-card p-5 shadow-xs">
          <p className="text-sm font-medium text-muted-foreground">Overall Resume Score</p>
          <p className="font-mono text-4xl font-semibold tracking-tight text-foreground">
            {o.score}
            <span className="text-lg text-muted-foreground">/100</span>
          </p>
          <Progress value={o.score} aria-label="Overall resume score" />
          <p className="text-sm leading-relaxed text-muted-foreground">{o.scoreNote}</p>
        </div>

        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-2">
          {facts.map(({ label, value, detail, icon: Icon }) => (
            <li key={label} className="flex items-start justify-between gap-4 rounded-xl border bg-card p-5 shadow-xs">
              <div className="flex min-w-0 flex-col gap-1.5">
                <p className="text-sm font-medium text-muted-foreground">{label}</p>
                <p className="text-lg font-semibold tracking-tight text-foreground">{value}</p>
                <p className="text-xs leading-relaxed text-muted-foreground">{detail}</p>
              </div>
              <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-secondary text-secondary-foreground">
                <Icon className="size-5" aria-hidden="true" />
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
