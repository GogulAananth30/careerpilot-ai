import {
  Briefcase,
  Compass,
  FileSearch,
  LayoutDashboard,
  MessagesSquare,
  Settings,
  Target,
  UserRound,
  type LucideIcon,
} from 'lucide-react'

export type NavItem = {
  title: string
  href: string
  icon: LucideIcon
  description: string
}

export const primaryNav: NavItem[] = [
  {
    title: 'Dashboard',
    href: '/',
    icon: LayoutDashboard,
    description: 'Your career preparation at a glance.',
  },
  {
    title: 'Resume Analyzer',
    href: '/resume-analyzer',
    icon: FileSearch,
    description: 'Upload a resume to extract skills and get structured feedback.',
  },
  {
    title: 'Job Matching',
    href: '/job-matching',
    icon: Briefcase,
    description: 'Compare your skills against role requirements.',
  },
  {
    title: 'Skill Gap Analysis',
    href: '/skill-gap-analysis',
    icon: Target,
    description: 'See which skills to build next for your target roles.',
  },
  {
    title: 'Career Recommendations',
    href: '/career-recommendations',
    icon: Compass,
    description: 'Explore career paths aligned with your profile.',
  },
  {
    title: 'Interview Preparation',
    href: '/interview-preparation',
    icon: MessagesSquare,
    description: 'Practice technical and HR interview questions.',
  },
]

export const accountNav: NavItem[] = [
  {
    title: 'My Profile',
    href: '/profile',
    icon: UserRound,
    description: 'Manage your academic details, skills and goals.',
  },
  {
    title: 'Settings',
    href: '/settings',
    icon: Settings,
    description: 'Notification, privacy and account preferences.',
  },
]

export const allNav = [...primaryNav, ...accountNav]

export function getNavItem(pathname: string) {
  return (
    allNav.find((item) =>
      item.href === '/' ? pathname === '/' : pathname.startsWith(item.href),
    ) ?? primaryNav[0]
  )
}
