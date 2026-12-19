'use client'

import * as React from 'react'
import { cn } from '@/lib/utils'

interface SwitchProps {
  checked?: boolean
  defaultChecked?: boolean
  onCheckedChange?: (checked: boolean) => void
  disabled?: boolean
  className?: string
  'aria-label'?: string
}

function Switch({
  className,
  checked,
  defaultChecked = false,
  onCheckedChange,
  disabled,
  'aria-label': ariaLabel,
  ...props
}: SwitchProps) {
  const [isChecked, setIsChecked] = React.useState(defaultChecked)
  const controlled = checked !== undefined
  const currentChecked = controlled ? checked : isChecked

  const handleToggle = () => {
    if (disabled) return
    const next = !currentChecked
    if (!controlled) setIsChecked(next)
    onCheckedChange?.(next)
  }

  const handleKeyDown = (event: React.KeyboardEvent) => {
    if (disabled) return
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      handleToggle()
    }
  }

  return (
    <button
      type="button"
      role="switch"
      aria-checked={currentChecked}
      aria-label={ariaLabel}
      disabled={disabled}
      onClick={handleToggle}
      onKeyDown={handleKeyDown}
      className={cn(
        'relative inline-flex size-6 shrink-0 cursor-pointer items-center rounded-full border-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50',
        currentChecked ? 'border-primary bg-primary' : 'border-border bg-background',
        className
      )}
      {...props}
    >
      <span
        className={cn(
          'pointer-events-none block size-2.5 rounded-full bg-white transition-transform duration-200',
          currentChecked ? 'translate-x-3' : 'translate-x-0.5'
        )}
        aria-hidden="true"
      />
    </button>
  )
}

export { Switch }