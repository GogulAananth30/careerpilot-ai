export type NotificationPreferences = {
  resumeFeedback: boolean
  jobOpportunities: boolean
  interviewReminders: boolean
  learningReminders: boolean
}

const SETTINGS_STORAGE_KEY = 'career-pilot-settings'

export const defaultNotificationPreferences: NotificationPreferences = {
  resumeFeedback: true,
  jobOpportunities: true,
  interviewReminders: true,
  learningReminders: true,
}

export function getNotificationPreferences(): NotificationPreferences {
  if (typeof window === 'undefined') return defaultNotificationPreferences
  try {
    const stored = window.localStorage.getItem(SETTINGS_STORAGE_KEY)
    if (stored) {
      const parsed = JSON.parse(stored)
      return { ...defaultNotificationPreferences, ...parsed }
    }
  } catch {
    // Ignore malformed data
  }
  return defaultNotificationPreferences
}

export function saveNotificationPreferences(prefs: NotificationPreferences): void {
  if (typeof window === 'undefined') return
  try {
    window.localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(prefs))
  } catch {
    // Ignore storage errors
  }
}