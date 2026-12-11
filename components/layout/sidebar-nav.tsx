'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Plane } from 'lucide-react'
import { cn } from '@/lib/utils'
import { accountNav, primaryNav, type NavItem } from '@/lib/navigation'

function isActive(pathname: string, href: string) {
  return href === '/' ? pathname === '/' : pathname.startsWith(href)
}

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2.5 rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-sidebar-ring">
      <span className="flex size-9 items-center justify-center rounded-lg bg-sidebar-primary text-sidebar-primary-foreground">
        <Plane className="size-5 -rotate-45" aria-hidden="true" />
      </span>
      <span className="flex flex-col leading-tight">
        <span className="text-base font-bold tracking-tight text-sidebar-accent-foreground">CareerPilot AI</span>
        <span className="text-xs text-sidebar-muted">Placement Prep</span>
      </span>
    </Link>
  )
}

function NavGroup({
  label,
  items,
  pathname,
  onNavigate,
}: {
  label: string
  items: NavItem[]
  pathname: string
  onNavigate?: () => void
}) {
  return (
    <div className="flex flex-col gap-1">
      <p className="px-3 pb-1 text-xs font-semibold uppercase tracking-wider text-sidebar-muted">{label}</p>
      <ul className="flex flex-col gap-0.5">
        {items.map((item) => {
          const active = isActive(pathname, item.href)
          const Icon = item.icon
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                onClick={onNavigate}
                aria-current={active ? 'page' : undefined}
                className={cn(
                  'group flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors outline-none focus-visible:ring-2 focus-visible:ring-sidebar-ring',
                  active
                    ? 'bg-sidebar-primary text-sidebar-primary-foreground shadow-sm'
                    : 'text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground',
                )}
              >
                <Icon
                  className={cn(
                    'size-4.5 shrink-0',
                    active ? 'text-sidebar-primary-foreground' : 'text-sidebar-muted group-hover:text-sidebar-accent-foreground',
                  )}
                  aria-hidden="true"
                />
                <span className="truncate">{item.title}</span>
              </Link>
            </li>
          )
        })}
      </ul>
    </div>
  )
}

export function SidebarNav({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname()

  return (
    <div className="flex h-full flex-col bg-sidebar text-sidebar-foreground">
      <div className="flex h-16 items-center border-b border-sidebar-border px-5">
        <Logo />
      </div>
      <nav aria-label="Main" className="flex flex-1 flex-col gap-6 overflow-y-auto px-3 py-5">
        <NavGroup label="Workspace" items={primaryNav} pathname={pathname} onNavigate={onNavigate} />
        <NavGroup label="Account" items={accountNav} pathname={pathname} onNavigate={onNavigate} />
      </nav>
      <div className="border-t border-sidebar-border p-4">
        <div className="flex flex-col gap-1 rounded-lg bg-sidebar-accent p-3">
          <p className="text-sm font-semibold text-sidebar-accent-foreground">Prototype mode</p>
          <p className="text-xs leading-relaxed text-sidebar-muted">
            All scores, roles and companies shown are sample data for demonstration.
          </p>
        </div>
      </div>
    </div>
  )
}
