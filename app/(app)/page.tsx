import { WelcomeBanner } from '@/components/dashboard/welcome-banner'
import { StatCards } from '@/components/dashboard/stat-cards'
import { CareerRecommendations } from '@/components/dashboard/career-recommendations'
import { JobMatches } from '@/components/dashboard/job-matches'
import { SkillsOverview } from '@/components/dashboard/skills-overview'
import { LearningProgress } from '@/components/dashboard/learning-progress'

export default function DashboardPage() {
  return (
    <>
      <WelcomeBanner />
      <StatCards />
      <CareerRecommendations />
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        <div className="xl:col-span-2">
          <JobMatches />
        </div>
        <div className="flex flex-col gap-6">
          <SkillsOverview />
          <LearningProgress />
        </div>
      </div>
    </>
  )
}
