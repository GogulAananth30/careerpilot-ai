import type { Metadata } from 'next'
import { CareerRecommendations } from '@/components/career-recommendations/career-recommendations'

export const metadata: Metadata = { title: 'Career Recommendations' }

export default function CareerRecommendationsPage() {
  return (
    <>
      <div className="flex flex-col gap-1">
        <h2 className="text-2xl font-bold tracking-tight text-balance text-foreground sm:text-3xl">Career Recommendations</h2>
        <p className="text-sm leading-relaxed text-pretty text-muted-foreground sm:text-base">
          Discover career paths that align with your skills, education and interests.
        </p>
      </div>
      <CareerRecommendations />
    </>
  )
}
