export const MAX_RESUME_BYTES = 5 * 1024 * 1024

export const resumeOverview = {
  score: 82,
  scoreNote: 'Strong technical foundation; summary and certifications are missing.',
  skillsCount: 24,
  education: {
    degree: 'B.Tech, Computer Science',
    institution: 'National Institute of Technology',
    detail: 'CGPA 8.4 / 10 · 2023 – 2027',
  },
  projectsCount: 4,
  projectsDetail: '2 include measurable outcomes',
  experience: {
    value: '6 months',
    detail: '1 internship · Backend Developer Intern',
  },
}

export const skillGroups: { category: string; skills: string[] }[] = [
  { category: 'Programming Languages', skills: ['Python', 'Java', 'JavaScript', 'TypeScript', 'C++', 'SQL'] },
  { category: 'Frameworks', skills: ['Flask', 'Django', 'React', 'Node.js', 'Express', 'scikit-learn'] },
  { category: 'Databases', skills: ['MySQL', 'PostgreSQL', 'MongoDB', 'SQLite', 'Redis'] },
  { category: 'Tools', skills: ['Git', 'GitHub', 'Docker', 'VS Code', 'Postman', 'Linux', 'Jira'] },
]

export type ResumeSection = { name: string; present: boolean; note: string }

export const resumeSections: ResumeSection[] = [
  { name: 'Contact Information', present: true, note: 'Email, phone, LinkedIn and GitHub found' },
  { name: 'Professional Summary', present: false, note: 'No summary at the top of the resume' },
  { name: 'Education', present: true, note: 'Degree, institution, dates and CGPA listed' },
  { name: 'Technical Skills', present: true, note: '24 skills listed in a dedicated section' },
  { name: 'Projects', present: true, note: '4 projects found' },
  { name: 'Experience', present: true, note: '1 internship with dates' },
  { name: 'Certifications', present: false, note: 'No certifications section found' },
]

export type Suggestion = {
  title: string
  detail: string
  priority: 'High' | 'Medium' | 'Low'
}

export const suggestions: Suggestion[] = [
  {
    title: 'Improve project descriptions',
    detail:
      'Two projects only list the tech stack. Describe the problem, your role and what you built, starting each bullet with an action verb.',
    priority: 'High',
  },
  {
    title: 'Add measurable achievements',
    detail:
      'Quantify impact where you can, for example “Reduced API response time by 40%” or “Served 2,000+ monthly users”.',
    priority: 'High',
  },
  {
    title: 'Include relevant technical skills',
    detail:
      'Roles you are targeting often ask for REST API design, unit testing and cloud basics (AWS or GCP). Add them if you have used them.',
    priority: 'Medium',
  },
  {
    title: 'Improve resume structure',
    detail:
      'Add a 2–3 line professional summary at the top and a certifications section, and keep the resume to a single page.',
    priority: 'Medium',
  },
]
