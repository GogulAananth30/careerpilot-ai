'use client'

import { useEffect, useId, useMemo, useState, type FormEvent } from 'react'
import {
  Check,
  Link2,
  Pencil,
  Plus,
  Save,
  Trash2,
  UserRound,
  X,
  ExternalLink,
} from 'lucide-react'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { SectionCard } from '@/components/shared/section-card'
import { skillCategories } from '@/lib/sample-data'

type Project = {
  id: string
  title: string
  description: string
  technologies: string[]
  githubUrl: string
}

type Profile = {
  name: string
  email: string
  phone: string
  location: string
  college: string
  degree: string
  department: string
  academicYear: string
  graduationYear: string
  cgpa: string
  skills: Record<string, string[]>
  projects: Project[]
  roles: string[]
  locations: string[]
  interests: string[]
  githubUrl: string
  linkedinUrl: string
  portfolioUrl: string
}

const profileStorageKey = 'career-pilot-profile'
const defaultProfile: Profile = {
  name: '', email: '', phone: '', location: '', college: '', degree: '', department: '',
  academicYear: '', graduationYear: '', cgpa: '',
  skills: Object.fromEntries(skillCategories.map(({ key }) => [key, []])),
  projects: [], roles: [], locations: [], interests: [], githubUrl: '', linkedinUrl: '', portfolioUrl: '',
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function normalizeString(value: unknown, fallback = ''): string {
  return typeof value === 'string' ? value : fallback
}

function normalizeStringArray(value: unknown): string[] {
  return Array.isArray(value) ? value.filter((item): item is string => typeof item === 'string').map((item) => item.trim()).filter(Boolean) : []
}

function normalizeProfile(value: unknown): Profile {
  const stored = isRecord(value) ? value : {}
  const storedSkills = isRecord(stored.skills) ? stored.skills : {}
  const skills: Record<string, string[]> = { ...defaultProfile.skills }
  Object.entries(storedSkills).forEach(([category, values]) => { if (Array.isArray(values)) skills[category] = normalizeStringArray(values) })

  const projects = Array.isArray(stored.projects) ? stored.projects.filter(isRecord).map((project, index) => ({
    id: normalizeString(project.id, `project-${index + 1}`),
    title: normalizeString(project.title),
    description: normalizeString(project.description),
    technologies: normalizeStringArray(project.technologies),
    githubUrl: normalizeString(project.githubUrl),
  })) : []

  return {
    ...cloneProfile(defaultProfile),
    name: normalizeString(stored.name), email: normalizeString(stored.email), phone: normalizeString(stored.phone), location: normalizeString(stored.location),
    college: normalizeString(stored.college), degree: normalizeString(stored.degree), department: normalizeString(stored.department), academicYear: normalizeString(stored.academicYear), graduationYear: normalizeString(stored.graduationYear), cgpa: normalizeString(stored.cgpa),
    skills, projects, roles: normalizeStringArray(stored.roles), locations: normalizeStringArray(stored.locations), interests: normalizeStringArray(stored.interests),
    githubUrl: normalizeString(stored.githubUrl), linkedinUrl: normalizeString(stored.linkedinUrl), portfolioUrl: normalizeString(stored.portfolioUrl),
  }
}

function cloneProfile(profile: Profile): Profile {
  return JSON.parse(JSON.stringify(profile)) as Profile
}

function Field({ label, children, required = false }: { label: string; children: React.ReactNode; required?: boolean }) {
  return (
    <label className="flex flex-col gap-1.5 text-sm font-medium text-foreground">
      <span>{label}{required ? <span className="ml-1 text-destructive" aria-hidden="true">*</span> : null}</span>
      {children}
    </label>
  )
}

function ReadOnlyValue({ value, empty = 'Not added yet' }: { value: string; empty?: string }) {
  return <p className={value ? 'text-sm text-foreground' : 'text-sm italic text-muted-foreground'}>{value || empty}</p>
}

function ListBadges({ items, empty = 'Not added yet' }: { items: string[]; empty?: string }) {
  if (!items.length) return <p className="text-sm italic text-muted-foreground">{empty}</p>
  return <div className="flex flex-wrap gap-2">{items.map((item) => <Badge key={item} variant="secondary">{item}</Badge>)}</div>
}

function TagsField({ label, value, onChange, placeholder }: { label: string; value: string[]; onChange: (value: string[]) => void; placeholder: string }) {
  const [draft, setDraft] = useState('')
  const add = () => {
    const next = draft.trim()
    if (next && !value.some((item) => item.toLowerCase() === next.toLowerCase())) onChange([...value, next])
    setDraft('')
  }
  const tagInputId = useId()
  return (
    <div className="flex flex-col gap-2">
      <div className="flex flex-col gap-1.5 text-sm font-medium text-foreground">
        <label htmlFor={tagInputId}>{label}</label>
        <div className="flex gap-2">
          <Input id={tagInputId} value={draft} placeholder={placeholder} onChange={(event) => setDraft(event.target.value)} onKeyDown={(event) => { if (event.key === 'Enter') { event.preventDefault(); add() } }} />
          <Button type="button" variant="outline" size="icon" aria-label={`Add ${label.toLowerCase()}`} onClick={add}><Plus /></Button>
        </div>
      </div>
      <div className="flex flex-wrap gap-2">
        {value.map((item) => <Badge key={item} variant="secondary" className="gap-1 pr-1">{item}<button type="button" className="rounded-full p-0.5 hover:bg-background/70" aria-label={`Remove ${item}`} onClick={() => onChange(value.filter((entry) => entry !== item))}><X className="size-3" /></button></Badge>)}
      </div>
    </div>
  )
}

function ProfileFields({ profile, setProfile }: { profile: Profile; setProfile: (profile: Profile) => void }) {
  const update = (key: keyof Profile, value: string) => setProfile({ ...profile, [key]: value })
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <Field label="Full name" required><Input value={profile.name} onChange={(e) => update('name', e.target.value)} /></Field>
      <Field label="Email" required><Input type="email" value={profile.email} onChange={(e) => update('email', e.target.value)} /></Field>
      <Field label="Phone number"><Input type="tel" value={profile.phone} onChange={(e) => update('phone', e.target.value)} /></Field>
      <Field label="Location"><Input value={profile.location} onChange={(e) => update('location', e.target.value)} /></Field>
    </div>
  )
}

function ProjectEditor({ project, onChange, onRemove }: { project: Project; onChange: (project: Project) => void; onRemove: () => void }) {
  const update = (key: keyof Project, value: string | string[]) => onChange({ ...project, [key]: value })
  return (
    <div className="rounded-lg border bg-muted/20 p-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Project title" required><Input value={project.title} onChange={(e) => update('title', e.target.value)} /></Field>
        <Field label="GitHub URL"><Input type="url" placeholder="https://github.com/..." value={project.githubUrl} onChange={(e) => update('githubUrl', e.target.value)} /></Field>
        <Field label="Description" required><textarea className="min-h-20 w-full rounded-lg border border-input bg-transparent px-2.5 py-2 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 sm:col-span-2" value={project.description} onChange={(e) => update('description', e.target.value)} /></Field>
        <Field label="Technologies used"><Input placeholder="Next.js, TypeScript" value={project.technologies.join(', ')} onChange={(e) => update('technologies', e.target.value.split(',').map((item) => item.trim()).filter(Boolean))} /></Field>
      </div>
      <div className="mt-4 flex justify-end"><Button type="button" variant="destructive" size="sm" onClick={onRemove}><Trash2 /> Remove project</Button></div>
    </div>
  )
}

export function ProfilePage() {
  const [profile, setProfile] = useState<Profile>(cloneProfile(defaultProfile))
  const [savedProfile, setSavedProfile] = useState<Profile>(cloneProfile(defaultProfile))
  const [editing, setEditing] = useState(false)
  const [skillDraft, setSkillDraft] = useState('')
  const [skillCategory, setSkillCategory] = useState(skillCategories[0].key)
  const skillInputId = useId()
  const skillSelectId = useId()
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; message: string } | null>(null)

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(profileStorageKey)
      if (stored) {
        try {
          const normalized = normalizeProfile(JSON.parse(stored))
          setProfile(normalized)
          setSavedProfile(cloneProfile(normalized))
        } catch {
          setFeedback({ type: 'error', message: 'Saved profile data could not be read. Your new profile starts with empty fields.' })
        }
      }
    } catch {
      setFeedback({ type: 'error', message: 'Saved profile data is unavailable in this browser.' })
    }
  }, [])

  const initials = useMemo(() => profile.name.split(' ').filter(Boolean).slice(0, 2).map((part) => part[0]).join('').toUpperCase() || '??', [profile.name])
  const allSkills = Object.values(profile.skills).flat()
  const updateProfile = (next: Profile) => { setProfile(next); setFeedback(null) }
  const addSkill = () => {
    const skill = skillDraft.trim()
    if (!skill) return
    if (allSkills.some((item) => item.toLowerCase() === skill.toLowerCase())) { setFeedback({ type: 'error', message: 'That skill is already in your profile.' }); return }
    updateProfile({ ...profile, skills: { ...profile.skills, [skillCategory]: [...(profile.skills[skillCategory] || []), skill] } })
    setSkillDraft('')
  }
  const removeSkill = (category: string, skill: string) => updateProfile({ ...profile, skills: { ...profile.skills, [category]: (profile.skills[category] || []).filter((item) => item !== skill) } })
  const addProject = () => updateProfile({ ...profile, projects: [...profile.projects, { id: `project-${Date.now()}`, title: '', description: '', technologies: [], githubUrl: '' }] })
  const updateProject = (project: Project) => updateProfile({ ...profile, projects: profile.projects.map((item) => item.id === project.id ? project : item) })
  const removeProject = (id: string) => updateProfile({ ...profile, projects: profile.projects.filter((project) => project.id !== id) })

  const validateUrl = (value: string) => { if (!value) return true; try { const url = new URL(value); return url.protocol === 'http:' || url.protocol === 'https:' } catch { return false } }
  const save = (event: FormEvent) => {
    event.preventDefault()
    if (!profile.name.trim() || !profile.email.trim() || !profile.college.trim() || !profile.degree.trim() || !profile.department.trim() || !profile.graduationYear.trim()) { setFeedback({ type: 'error', message: 'Please complete all required profile and academic fields.' }); return }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(profile.email)) { setFeedback({ type: 'error', message: 'Enter a valid email address.' }); return }
    const graduationYear = Number(profile.graduationYear)
    const currentYear = new Date().getFullYear()
    if (!/^\d{4}$/.test(profile.graduationYear) || graduationYear < 1900 || graduationYear > currentYear + 10) { setFeedback({ type: 'error', message: `Graduation year must be a four-digit year between 1900 and ${currentYear + 10}.` }); return }
    if (profile.cgpa) {
      const cgpa = Number(profile.cgpa)
      if (!Number.isFinite(cgpa) || cgpa < 0 || cgpa > 10) { setFeedback({ type: 'error', message: 'CGPA must be a number from 0 to 10 on the displayed 10-point scale.' }); return }
    }
    const urls = [profile.githubUrl, profile.linkedinUrl, profile.portfolioUrl, ...profile.projects.map((project) => project.githubUrl)]
    if (urls.some((url) => !validateUrl(url))) { setFeedback({ type: 'error', message: 'Use a complete URL beginning with https:// or http://.' }); return }
    if (profile.projects.some((project) => !project.title.trim() || !project.description.trim())) { setFeedback({ type: 'error', message: 'Each project needs a title and description.' }); return }
    try {
      window.localStorage.setItem(profileStorageKey, JSON.stringify(profile))
      setSavedProfile(cloneProfile(profile)); setEditing(false); setFeedback({ type: 'success', message: 'Profile changes saved on this device.' })
    } catch {
      setFeedback({ type: 'error', message: 'Your profile could not be saved in this browser. Your unsaved changes are still here.' })
    }
  }
  const cancel = () => { setProfile(cloneProfile(savedProfile)); setEditing(false); setFeedback(null) }

  return (
    <form onSubmit={save} className="flex flex-col gap-6">
      <div className="flex flex-col gap-1"><p className="text-sm font-medium text-primary">Student profile</p><h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">My Profile</h2><p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">Keep your profile current so CareerPilot can tailor recommendations to your goals.</p></div>
      <section className="flex flex-col gap-5 rounded-xl border bg-card p-5 shadow-xs sm:flex-row sm:items-center sm:justify-between sm:p-6">
        <div className="flex items-center gap-4"><Avatar size="lg" className="size-16"><AvatarFallback className="bg-secondary text-lg font-semibold text-secondary-foreground">{initials}</AvatarFallback></Avatar><div className="min-w-0"><h1 className="truncate text-xl font-bold text-foreground">{profile.name || 'Your name'}</h1><p className="truncate text-sm text-muted-foreground">{profile.email || 'Your email'}</p><p className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-muted-foreground"><span>{profile.degree || 'Degree'} · {profile.department || 'Department'}</span><span className="hidden size-1 rounded-full bg-muted-foreground/50 sm:block" /><span>Class of {profile.graduationYear || '—'}</span></p></div></div>
        <div className="flex shrink-0 gap-2">{editing ? <><Button type="button" variant="outline" onClick={cancel}><X /> Cancel</Button><Button type="submit"><Save /> Save changes</Button></> : <Button type="button" onClick={() => { setEditing(true); setFeedback(null) }}><Pencil /> Edit profile</Button>}</div>
      </section>
      {feedback ? <div role={feedback.type === 'error' ? 'alert' : 'status'} className={`flex items-center gap-2 rounded-lg border px-4 py-3 text-sm ${feedback.type === 'success' ? 'border-success/20 bg-success/10 text-success-foreground' : 'border-destructive/20 bg-destructive/10 text-destructive'}`}><span className="flex size-5 items-center justify-center rounded-full bg-current/10">{feedback.type === 'success' ? <Check className="size-3.5" /> : <X className="size-3.5" />}</span>{feedback.message}</div> : null}

      <div className="grid gap-6 xl:grid-cols-2">
        <SectionCard title="Personal information" description="How we should identify and contact you.">{editing ? <ProfileFields profile={profile} setProfile={updateProfile} /> : <div className="grid gap-5 sm:grid-cols-2"><div><p className="text-xs font-medium text-muted-foreground">Full name</p><ReadOnlyValue value={profile.name} /></div><div><p className="text-xs font-medium text-muted-foreground">Email</p><ReadOnlyValue value={profile.email} /></div><div><p className="text-xs font-medium text-muted-foreground">Phone number</p><ReadOnlyValue value={profile.phone} /></div><div><p className="text-xs font-medium text-muted-foreground">Location</p><ReadOnlyValue value={profile.location} /></div></div>}</SectionCard>
        <SectionCard title="Academic information" description="Your current study details.">{editing ? <div className="grid gap-4 sm:grid-cols-2"><Field label="College name" required><Input value={profile.college} onChange={(e) => updateProfile({ ...profile, college: e.target.value })} /></Field><Field label="Degree" required><Input value={profile.degree} onChange={(e) => updateProfile({ ...profile, degree: e.target.value })} /></Field><Field label="Department" required><Input value={profile.department} onChange={(e) => updateProfile({ ...profile, department: e.target.value })} /></Field><Field label="Current academic year"><Input value={profile.academicYear} onChange={(e) => updateProfile({ ...profile, academicYear: e.target.value })} /></Field><Field label="Graduation year" required><Input inputMode="numeric" placeholder="e.g. 2027" value={profile.graduationYear} onChange={(e) => updateProfile({ ...profile, graduationYear: e.target.value })} /></Field><Field label="CGPA (0–10 scale)"><Input inputMode="decimal" placeholder="e.g. 8.5" value={profile.cgpa} onChange={(e) => updateProfile({ ...profile, cgpa: e.target.value })} /></Field></div> : <div className="grid gap-5 sm:grid-cols-2"><div className="sm:col-span-2"><p className="text-xs font-medium text-muted-foreground">College name</p><ReadOnlyValue value={profile.college} /></div><div><p className="text-xs font-medium text-muted-foreground">Degree</p><ReadOnlyValue value={profile.degree} /></div><div><p className="text-xs font-medium text-muted-foreground">Department</p><ReadOnlyValue value={profile.department} /></div><div><p className="text-xs font-medium text-muted-foreground">Current academic year</p><ReadOnlyValue value={profile.academicYear} /></div><div><p className="text-xs font-medium text-muted-foreground">Graduation year</p><ReadOnlyValue value={profile.graduationYear} /></div><div><p className="text-xs font-medium text-muted-foreground">CGPA (0–10 scale)</p><ReadOnlyValue value={profile.cgpa} /></div></div>}</SectionCard>
      </div>

      <SectionCard title="Technical skills" description="Showcase the skills you are building across different areas."><div className="flex flex-col gap-5">{editing ? <div className="flex flex-col gap-2 sm:flex-row sm:items-end"><div className="flex flex-col gap-1.5 text-sm font-medium text-foreground"><label htmlFor={skillInputId}>Skill name</label><Input id={skillInputId} value={skillDraft} placeholder="e.g. React" onChange={(e) => setSkillDraft(e.target.value)} onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); addSkill() } }} /></div><div className="flex flex-col gap-1.5 text-sm font-medium text-foreground"><label htmlFor={skillSelectId}>Skill category</label><select id={skillSelectId} className="h-8 rounded-lg border border-input bg-background px-2 text-sm" value={skillCategory} onChange={(e) => setSkillCategory(e.target.value)}>{skillCategories.map((category) => <option key={category.key} value={category.key}>{category.category}</option>)}</select></div><Button type="button" variant="outline" size="icon" aria-label="Add skill" onClick={addSkill}><Plus /></Button></div> : null}{skillCategories.map((category) => <div key={category.key} className="flex flex-col gap-2"><p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">{category.category}</p><div className="flex flex-wrap gap-2">{(profile.skills[category.key] || []).map((skill) => <Badge key={skill} variant="secondary" className="gap-1 pr-1">{skill}{editing ? <button type="button" className="rounded-full p-0.5 hover:bg-background/70" aria-label={`Remove ${skill}`} onClick={() => removeSkill(category.key, skill)}><X className="size-3" /></button> : null}</Badge>)}{!profile.skills[category.key]?.length ? <span className="text-sm italic text-muted-foreground">No skills added</span> : null}</div></div>)}</div></SectionCard>

      <SectionCard title="Projects" description="Add projects that demonstrate how you apply your skills." action={editing ? <Button type="button" variant="outline" size="sm" onClick={addProject}><Plus /> Add project</Button> : null}><div className="flex flex-col gap-4">{profile.projects.length ? profile.projects.map((project) => editing ? <ProjectEditor key={project.id} project={project} onChange={updateProject} onRemove={() => removeProject(project.id)} /> : <article key={project.id} className="rounded-lg border p-4"><div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between"><div><h3 className="font-semibold text-foreground">{project.title}</h3><p className="mt-1 text-sm leading-relaxed text-muted-foreground">{project.description}</p></div>{project.githubUrl ? <a href={project.githubUrl} target="_blank" rel="noreferrer" className="inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-primary hover:underline">View code <ExternalLink className="size-3.5" /></a> : null}</div><div className="mt-3 flex flex-wrap gap-2">{project.technologies.map((technology) => <Badge key={technology} variant="outline">{technology}</Badge>)}</div></article>) : <p className="text-sm italic text-muted-foreground">No projects added yet.</p>}</div></SectionCard>

      <div className="grid gap-6 xl:grid-cols-2">
        <SectionCard title="Career preferences" description="Tell us what kinds of opportunities you want to discover.">{editing ? <div className="flex flex-col gap-5"><TagsField label="Preferred job roles" value={profile.roles} onChange={(roles) => updateProfile({ ...profile, roles })} placeholder="e.g. Frontend Engineer" /><TagsField label="Preferred locations" value={profile.locations} onChange={(locations) => updateProfile({ ...profile, locations })} placeholder="e.g. Hyderabad" /><TagsField label="Areas of interest" value={profile.interests} onChange={(interests) => updateProfile({ ...profile, interests })} placeholder="e.g. Fintech" /></div> : <div className="flex flex-col gap-4"><div><p className="mb-2 text-xs font-medium text-muted-foreground">Preferred job roles</p><ListBadges items={profile.roles} /></div><div><p className="mb-2 text-xs font-medium text-muted-foreground">Preferred locations</p><ListBadges items={profile.locations} /></div><div><p className="mb-2 text-xs font-medium text-muted-foreground">Areas of interest</p><ListBadges items={profile.interests} /></div></div>}</SectionCard>
        <SectionCard title="Social profiles" description="Make it easy for people to learn more about your work.">{editing ? <div className="flex flex-col gap-4"><Field label="GitHub URL"><div className="relative"><Link2 className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground" /><Input className="pl-9" type="url" placeholder="https://github.com/you" value={profile.githubUrl} onChange={(e) => updateProfile({ ...profile, githubUrl: e.target.value })} /></div></Field><Field label="LinkedIn URL"><div className="relative"><Link2 className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground" /><Input className="pl-9" type="url" placeholder="https://linkedin.com/in/you" value={profile.linkedinUrl} onChange={(e) => updateProfile({ ...profile, linkedinUrl: e.target.value })} /></div></Field><Field label="Portfolio URL"><div className="relative"><ExternalLink className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground" /><Input className="pl-9" type="url" placeholder="https://yourportfolio.com" value={profile.portfolioUrl} onChange={(e) => updateProfile({ ...profile, portfolioUrl: e.target.value })} /></div></Field></div> : <div className="flex flex-col gap-3">{[[Link2, 'GitHub', profile.githubUrl], [Link2, 'LinkedIn', profile.linkedinUrl], [ExternalLink, 'Portfolio', profile.portfolioUrl]].map(([, label, url]) => <div key={label as string} className="flex items-center gap-3"><Link2 className="size-4 text-muted-foreground" /><span className="w-20 text-sm font-medium">{label as string}</span>{url ? <a href={url as string} target="_blank" rel="noreferrer" className="truncate text-sm text-primary hover:underline">{url as string}</a> : <span className="text-sm italic text-muted-foreground">Not added yet</span>}</div>)}</div>}</SectionCard>
      </div>
      <p className="flex items-center gap-2 text-xs text-muted-foreground"><UserRound className="size-3.5" /> Your profile is stored locally in this browser for this prototype.</p>
    </form>
  )
}
