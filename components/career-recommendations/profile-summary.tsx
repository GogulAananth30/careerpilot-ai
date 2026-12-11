import { BriefcaseBusiness, GraduationCap, Heart, Layers } from 'lucide-react'
import { SampleBadge, SectionCard, SkillChip } from '@/components/shared/section-card'
import { STUDENT_PROFILE } from '@/lib/career-recommendations-sample'

function ProfileItem({
  icon: Icon,
  label,
  children,
}: {
  icon: React.ComponentType<{ className?: string; 'aria-hidden'?: boolean }>
  label: string
  children: React.ReactNode
}) {
  return (
    <div className="flex gap-3 rounded-lg border bg-muted/30 p-4">
      <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-secondary text-secondary-foreground">
        <Icon className="size-4" aria-hidden />
      </span>
      <div className="flex min-w-0 flex-col gap-1.5">
        <dt className="text-xs font-medium text-muted-foreground">{label}</dt>
        <dd className="text-sm text-foreground">{children}</dd>
      </div>
    </div>
  )
}

export function ProfileSummary() {
  return (
    <SectionCard
      title="Student Profile Summary"
      description="The sample profile these recommendations are based on."
      action={<SampleBadge />}
    >
      <dl className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <ProfileItem icon={GraduationCap} label="Education">
          <span className="font-medium">{STUDENT_PROFILE.education}</span>
          <span className="block text-xs text-muted-foreground">{STUDENT_PROFILE.institution}</span>
        </ProfileItem>
        <ProfileItem icon={BriefcaseBusiness} label="Experience level">
          <span className="font-medium">{STUDENT_PROFILE.experienceLevel}</span>
        </ProfileItem>
        <ProfileItem icon={Layers} label={`Current skills (${STUDENT_PROFILE.skills.length})`}>
          <span className="flex flex-wrap gap-1.5">
            {STUDENT_PROFILE.skills.map((skill) => (
              <SkillChip key={skill} tone="match">
                {skill}
              </SkillChip>
            ))}
          </span>
        </ProfileItem>
        <ProfileItem icon={Heart} label="Areas of interest">
          <span className="flex flex-wrap gap-1.5">
            {STUDENT_PROFILE.interests.map((interest) => (
              <SkillChip key={interest}>{interest}</SkillChip>
            ))}
          </span>
        </ProfileItem>
      </dl>
    </SectionCard>
  )
}
