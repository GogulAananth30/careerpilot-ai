'use client'

import { Sun, Moon, Monitor, Check } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { SectionCard } from '@/components/shared/section-card'
import { Separator } from '@/components/ui/separator'
import { useTheme, type Theme } from '@/components/settings/theme-provider'
import { cn } from '@/lib/utils'
import { useEffect, useState } from 'react'

type ThemeOption = {
  value: Theme
  label: string
  description: string
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>
}

const THEME_OPTIONS: ThemeOption[] = [
  {
    value: 'light',
    label: 'Light',
    description: 'Always use light theme',
    icon: Sun,
  },
  {
    value: 'dark',
    label: 'Dark',
    description: 'Always use dark theme',
    icon: Moon,
  },
  {
    value: 'system',
    label: 'System',
    description: 'Follow your operating system preference',
    icon: Monitor,
  },
]

export function AppearanceSection() {
  const { theme, setTheme, resolvedTheme } = useTheme()
  const [isMounted, setIsMounted] = useState(false)

  useEffect(() => {
    setIsMounted(true)
  }, [])

  const handleSelect = (value: Theme) => {
    setTheme(value)
  }

  return (
    <SectionCard title="Appearance" description="Choose your preferred visual theme.">
      <div className="space-y-4">
        <p className="text-sm text-muted-foreground">
          Your theme choice is saved on this device and applied across CareerPilot.
        </p>
        <Separator />
        <div className="space-y-2">
          {THEME_OPTIONS.map((option) => {
            const isActive = theme === option.value
            const Icon = option.icon
            return (
              <Button
                key={option.value}
                type="button"
                variant={isActive ? 'default' : 'outline'}
                onClick={() => handleSelect(option.value)}
                className={cn(
                  'flex items-center justify-between w-full text-left',
                  isActive ? 'bg-primary text-primary-foreground' : ''
                )}
                aria-pressed={isActive}
              >
                <div className="flex items-center gap-3">
                  <Icon className="size-4 shrink-0" aria-hidden="true" />
                  <div>
                    <span className="font-medium">{option.label}</span>
                    <p className="text-xs text-muted-foreground">{option.description}</p>
                  </div>
                </div>
                {isActive && <Check className="size-4" aria-hidden="true" />}
              </Button>
            )
          })}
        </div>
        <Separator />
        <div className="flex items-center gap-2 text-sm">
          <span className="font-medium">Currently applied:</span>{' '}
          <span className="text-muted-foreground">
            {isMounted ? (
              <>
                {resolvedTheme === 'dark' ? 'Dark' : 'Light'}
                {theme === 'system' ? ' (system)' : ''}
              </>
            ) : (
              'Loading…'
            )}
          </span>
        </div>
      </div>
    </SectionCard>
  )
}
