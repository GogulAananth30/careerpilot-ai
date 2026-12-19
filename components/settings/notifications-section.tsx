'use client'

import { useEffect, useState } from 'react'
import { Switch } from '@/components/ui/switch'
import { SectionCard } from '@/components/shared/section-card'
import { Separator } from '@/components/ui/separator'
import {
  getNotificationPreferences,
  saveNotificationPreferences,
  defaultNotificationPreferences,
  type NotificationPreferences,
} from '@/lib/settings-storage'
import { useToast } from '@/components/ui/toast'

type NotificationPref = {
  key: keyof NotificationPreferences
  title: string
  description: string
}

const NOTIFICATION_PREFS: NotificationPref[] = [
  {
    key: 'resumeFeedback',
    title: 'Resume feedback updates',
    description: 'Notify when resume analysis results are ready.',
  },
  {
    key: 'jobOpportunities',
    title: 'Job opportunity updates',
    description: 'Notify about new job matches and opportunities.',
  },
  {
    key: 'interviewReminders',
    title: 'Interview reminders',
    description: 'Notify about upcoming interview sessions.',
  },
  {
    key: 'learningReminders',
    title: 'Learning reminders',
    description: 'Notify about skill development and learning progress.',
  },
]

export function NotificationsSection() {
  const { addToast } = useToast()
  const [prefs, setPrefs] = useState<NotificationPreferences>(defaultNotificationPreferences)

  useEffect(() => {
    setPrefs(getNotificationPreferences())
  }, [])

  const handleToggle = (key: keyof NotificationPreferences, checked: boolean) => {
    const next = { ...prefs, [key]: checked }
    setPrefs(next)
    saveNotificationPreferences(next)
    addToast('success', 'Notification preferences saved.')
  }

  return (
    <SectionCard title="Notification preferences" description="Configure which local notifications you want to receive.">
      <div className="space-y-4">
        <p className="text-sm text-muted-foreground">
          These preferences are stored locally on this device only. Notifications are not sent to any server or third party.
        </p>
        <Separator />
        <div className="space-y-3">
          {NOTIFICATION_PREFS.map((pref) => (
            <div key={pref.key} className="flex items-center justify-between">
              <div>
                <span className="font-medium">{pref.title}</span>
                <p className="text-xs text-muted-foreground">{pref.description}</p>
              </div>
              <Switch
                checked={prefs[pref.key]}
                onCheckedChange={(checked) => handleToggle(pref.key, checked)}
                aria-label={pref.title}
              />
            </div>
          ))}
        </div>
      </div>
    </SectionCard>
  )
}