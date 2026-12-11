import { SampleBadge, SectionCard, SkillChip } from '@/components/shared/section-card'
import { getCareerCoverage, type CareerRecommendation } from '@/lib/career-recommendations-sample'

function ChipList({ skills, tone }: { skills: string[]; tone?: 'match' | 'missing' }) {
  if (skills.length === 0) return <span className="text-xs text-muted-foreground">None</span>
  return (
    <div className="flex flex-wrap gap-1.5">
      {skills.map((skill) => (
        <SkillChip key={skill} tone={tone}>
          {skill}
        </SkillChip>
      ))}
    </div>
  )
}

export function CareerComparison({
  careers,
  preferredId,
}: {
  careers: CareerRecommendation[]
  preferredId: string | null
}) {
  return (
    <SectionCard
      title="Career Comparison"
      description="Required skills for each role compared with your sample profile."
      action={<SampleBadge />}
    >
      {careers.length === 0 ? (
        <p className="text-sm text-muted-foreground">No careers match the current filters.</p>
      ) : (
        <div className="-mx-5 overflow-x-auto sm:-mx-6">
          <table className="w-full min-w-[56rem] border-collapse text-left text-sm">
            <caption className="sr-only">Comparison of recommended careers by skill coverage</caption>
            <thead>
              <tr className="border-b text-xs text-muted-foreground">
                <th scope="col" className="px-5 py-3 font-medium sm:px-6">Career role</th>
                <th scope="col" className="px-3 py-3 font-medium">Required skills</th>
                <th scope="col" className="px-3 py-3 font-medium">Skills you have</th>
                <th scope="col" className="px-3 py-3 font-medium">Missing skills</th>
                <th scope="col" className="px-5 py-3 font-medium sm:px-6">Skill coverage</th>
              </tr>
            </thead>
            <tbody>
              {careers.map((career) => {
                const { have, missing, coverage } = getCareerCoverage(career)
                return (
                  <tr
                    key={career.id}
                    className={career.id === preferredId ? 'border-b bg-secondary/50 align-top last:border-0' : 'border-b align-top last:border-0'}
                  >
                    <th scope="row" className="px-5 py-4 font-semibold text-foreground sm:px-6">
                      {career.title}
                      <span className="block text-xs font-normal text-muted-foreground">{career.category}</span>
                    </th>
                    <td className="px-3 py-4"><ChipList skills={career.requiredSkills} /></td>
                    <td className="px-3 py-4"><ChipList skills={have} tone="match" /></td>
                    <td className="px-3 py-4"><ChipList skills={missing} tone="missing" /></td>
                    <td className="px-5 py-4 sm:px-6">
                      <div className="flex w-32 flex-col gap-1.5">
                        <span className="font-mono text-sm font-semibold text-foreground">
                          {coverage}%
                          <span className="ml-1 text-xs font-normal text-muted-foreground">
                            ({have.length}/{career.requiredSkills.length})
                          </span>
                        </span>
                        <div
                          className="h-1.5 w-full overflow-hidden rounded-full bg-muted"
                          role="progressbar"
                          aria-valuenow={coverage}
                          aria-valuemin={0}
                          aria-valuemax={100}
                          aria-label={`${career.title} skill coverage`}
                          aria-valuetext={`${coverage}% skill coverage, ${have.length} of ${career.requiredSkills.length} required skills matched`}
                        >
                          <div className="h-full rounded-full bg-primary" style={{ width: `${coverage}%` }} />
                        </div>
                      </div>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      )}
      <p className="text-xs leading-relaxed text-muted-foreground">
        Skill coverage = skills you have ÷ required skills × 100. It reflects skill overlap only and is not a hiring or
        salary prediction.
      </p>
    </SectionCard>
  )
}
