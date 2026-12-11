import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { buttonVariants } from '@/components/ui/button'
import type { NavItem } from '@/lib/navigation'

export function PagePlaceholder({ item, highlights }: { item: NavItem; highlights: string[] }) {
  const Icon = item.icon
  return (
    <>
      <div className="flex flex-col gap-1">
        <h2 className="text-2xl font-bold tracking-tight text-balance text-foreground">{item.title}</h2>
        <p className="text-sm leading-relaxed text-pretty text-muted-foreground">{item.description}</p>
      </div>
      <section className="flex flex-col items-center gap-5 rounded-xl border border-dashed bg-card px-6 py-16 text-center shadow-xs">
        <span className="flex size-12 items-center justify-center rounded-xl bg-secondary text-secondary-foreground">
          <Icon className="size-6" aria-hidden="true" />
        </span>
        <div className="flex max-w-md flex-col gap-2">
          <h3 className="text-lg font-semibold text-foreground">This module is in design</h3>
          <p className="text-sm leading-relaxed text-muted-foreground">
            The {item.title} screen will follow the same design system as the dashboard. Planned capabilities:
          </p>
        </div>
        <ul className="flex flex-wrap justify-center gap-2">
          {highlights.map((h) => (
            <li key={h} className="rounded-md bg-muted px-2.5 py-1 text-xs font-medium text-foreground/80">
              {h}
            </li>
          ))}
        </ul>
        <Link href="/" className={buttonVariants({ variant: 'outline' })}>
          <ArrowLeft aria-hidden="true" />
          Back to dashboard
        </Link>
      </section>
    </>
  )
}
