'use client'

import { useState } from 'react'
import { Download, Trash2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { SectionCard } from '@/components/shared/section-card'
import { Separator } from '@/components/ui/separator'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { useToast } from '@/components/ui/toast'
import { getStoredTheme } from '@/lib/theme'

function getStoredProfile(): unknown {
  if (typeof window === 'undefined') return null
  try {
    const stored = window.localStorage.getItem(PROFILE_STORAGE_KEY)
    if (!stored) return null
    return JSON.parse(stored)
  } catch {
    return null
  }
}

export function PrivacySection() {
  const { addToast } = useToast()
  const [open, setOpen] = useState(false)
  const [exporting, setExporting] = useState(false)
  const [clearing, setClearing] = useState(false)

  const handleExport = () => {
    setExporting(true)
    try {
      const profile = getStoredProfile()
      const settingsRaw = window.localStorage.getItem(SETTINGS_STORAGE_KEY)
      const settings = settingsRaw ? JSON.parse(settingsRaw) : {}
      const theme = getStoredTheme()

      const exportData = {
        exportedAt: new Date().toISOString(),
        profile: profile ?? null,
        settings,
        theme,
      }

      const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: 'application/json' })
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `career-pilot-data-${new Date().toISOString().split('T')[0]}.json`
      document.body.appendChild(a)
      a.click()
      document.body.removeChild(a)
      URL.revokeObjectURL(url)
      addToast('success', 'Profile and settings exported successfully.')
    } catch {
      addToast('error', 'Failed to export data. Please try again.')
    } finally {
      setExporting(false)
    }
  }

  const handleClear = () => {
    setClearing(true)
    try {
      window.localStorage.removeItem(PROFILE_STORAGE_KEY)
      addToast('success', 'Profile data cleared.')
    } catch {
      addToast('error', 'Failed to clear profile data.')
    } finally {
      setClearing(false)
      setOpen(false)
    }
  }

  return (
    <SectionCard title="Privacy and data" description="Export your data or clear locally saved information.">
      <div className="space-y-4">
        <p className="text-sm text-muted-foreground">
          All CareerPilot data is stored locally in your browser. No data is sent to a server.
        </p>
        <Separator />

        <div className="space-y-3">
          <Button
            type="button"
            variant="outline"
            onClick={handleExport}
            disabled={exporting}
            className="w-full sm:w-auto"
          >
            <Download className="size-4 mr-2" aria-hidden="true" />
            {exporting ? 'Exporting...' : 'Export profile and settings'}
          </Button>
        </div>

        <Separator />

        <div className="space-y-3">
          <Button
            type="button"
            variant="destructive"
            onClick={() => setOpen(true)}
            disabled={clearing}
            className="w-full sm:w-auto"
          >
            <Trash2 className="size-4 mr-2" aria-hidden="true" />
            {clearing ? 'Clearing...' : 'Clear profile data'}
          </Button>

          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger>
              <button type="button" className="hidden" aria-hidden="true" />
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Clear profile data</DialogTitle>
                <DialogDescription>
                  This will permanently remove your locally saved profile information, including personal details, skills, projects, and preferences. This action cannot be undone.
                </DialogDescription>
              </DialogHeader>
              <DialogFooter>
                <Button type="button" variant="outline" onClick={() => setOpen(false)}>
                  Cancel
                </Button>
                <Button type="button" variant="destructive" onClick={handleClear} disabled={clearing}>
                  {clearing ? 'Clearing...' : 'Clear data'}
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </div>
    </SectionCard>
  )
}