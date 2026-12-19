import packageJson from '@/package.json'
import { Settings } from 'lucide-react'
import { SectionCard } from '@/components/shared/section-card'
import { Separator } from '@/components/ui/separator'

export function AboutSection() {
  return (
    <SectionCard title="About CareerPilot" description="Information about this application.">
      <div className="space-y-4">
        <div className="flex items-center gap-4">
          <div className="flex size-12 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <Settings className="size-6" aria-hidden="true" />
          </div>
          <div>
            <h3 className="font-semibold">CareerPilot AI</h3>
            <p className="text-sm text-muted-foreground">Placement Preparation Workspace</p>
          </div>
        </div>
        <Separator />
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-muted-foreground">Version</span>
            <span>{packageJson.version}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Type</span>
            <span>Student prototype</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Data storage</span>
            <span>Local browser storage</span>
          </div>
        </div>
        <Separator />
        <p className="text-sm text-muted-foreground">
          CareerPilot AI is a placement preparation prototype. All profile and preference data is stored locally in your browser using LocalStorage. No data is transmitted to a server.
        </p>
      </div>
    </SectionCard>
  )
}