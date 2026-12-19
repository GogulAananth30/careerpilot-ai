import { SidebarNav } from '@/components/layout/sidebar-nav'
import { TopNav } from '@/components/layout/top-nav'
import { ThemeProvider } from '@/components/settings/theme-provider'

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider>
      <div className="min-h-dvh bg-background">
        <aside className="fixed inset-y-0 left-0 z-40 hidden w-64 lg:block">
          <SidebarNav />
        </aside>
        <div className="flex min-h-dvh flex-col lg:pl-64">
          <TopNav />
          <main className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-6 p-4 sm:p-6 lg:p-8">{children}</main>
        </div>
      </div>
    </ThemeProvider>
  )
}
