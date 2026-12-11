import Link from 'next/link'
import { FileUp, MessagesSquare } from 'lucide-react'
import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'

export function WelcomeBanner() {
  return (
    <section className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div className="flex flex-col gap-1">
        <h2 className="text-2xl font-bold tracking-tight text-balance text-foreground sm:text-3xl">Welcome back!</h2>
        <p className="text-sm leading-relaxed text-pretty text-muted-foreground sm:text-base">
          {"Let's move one step closer to your career goals."}
        </p>
      </div>
      <div className="flex flex-wrap gap-2">
        <Link href="/interview-preparation" className={cn(buttonVariants({ variant: 'outline' }), 'h-9 bg-card px-3')}>
          <MessagesSquare aria-hidden="true" />
          Practice interview
        </Link>
        <Link href="/resume-analyzer" className={cn(buttonVariants(), 'h-9 px-3')}>
          <FileUp aria-hidden="true" />
          Analyze resume
        </Link>
      </div>
    </section>
  )
}
