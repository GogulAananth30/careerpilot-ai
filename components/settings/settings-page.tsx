'use client'

import { useState } from 'react'
import { ToastProvider } from '@/components/ui/toast'
import { Separator } from '@/components/ui/separator'
import { Button } from '@/components/ui/button'
import { AppearanceSection } from '@/components/settings/appearance-section'
import { NotificationsSection } from '@/components/settings/notifications-section'
import { PrivacySection } from '@/components/settings/privacy-section'
import { AboutSection } from '@/components/settings/about-section'

type Section = 'appearance' | 'notifications' | 'privacy' | 'about'

const SECTIONS: { key: Section; title: string }[] = [
  { key: 'appearance', title: 'Appearance' },
  { key: 'notifications', title: 'Notification preferences' },
  { key: 'privacy', title: 'Privacy and data' },
  { key: 'about', title: 'About CareerPilot' },
]

export function SettingsPage() {
  const [activeSection, setActiveSection] = useState<Section>('appearance')

  return (
    <ToastProvider>
      <div className="flex flex-col gap-6">
        <div className="flex flex-col gap-1">
          <h2 className="text-2xl font-bold tracking-tight text-foreground">Settings</h2>
          <p className="text-sm leading-relaxed text-muted-foreground">
            Manage your application preferences and data.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {SECTIONS.map((section) => {
            const isActive = activeSection === section.key
            return (
              <Button
                key={section.key}
                type="button"
                variant={isActive ? 'default' : 'outline'}
                onClick={() => setActiveSection(section.key)}
                className="text-sm"
                aria-pressed={isActive}
              >
                {section.title}
              </Button>
            )
          })}
        </div>

        <Separator />

        {activeSection === 'appearance' && <AppearanceSection />}
        {activeSection === 'notifications' && <NotificationsSection />}
        {activeSection === 'privacy' && <PrivacySection />}
        {activeSection === 'about' && <AboutSection />}
      </div>
    </ToastProvider>
  )
}