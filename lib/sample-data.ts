// All data in this file is illustrative sample data for the UI prototype.

export const sampleStudent = {
  name: 'Aarav Sharma',
  initials: 'AS',
  email: 'aarav.sharma@example.edu',
  program: 'B.Tech Computer Science · Year 4',
}

export type Stat = {
  label: string
  value: string
  detail: string
  icon: 'resume' | 'jobs' | 'skills' | 'interviews'
}

export const stats: Stat[] = [
  { label: 'Resume Analysis', value: '82/100', detail: 'Sample score · 3 suggestions open', icon: 'resume' },
  { label: 'Job Matches', value: '12', detail: 'Sample roles compared', icon: 'jobs' },
  { label: 'Skills Identified', value: '24', detail: 'Across 4 categories', icon: 'skills' },
  { label: 'Interview Sessions', value: '7', detail: '2 completed this week', icon: 'interviews' },
]

export type CareerRecommendation = {
  title: string
  summary: string
  reasons: string[]
  alignedSkills: number
  totalSkills: number
}

export const careerRecommendations: CareerRecommendation[] = [
  {
    title: 'Python Developer',
    summary:
      'Your projects show strong backend fundamentals with Python and REST APIs, which map closely to this role.',
    reasons: ['Python', 'Flask', 'SQL', 'Git'],
    alignedSkills: 7,
    totalSkills: 9,
  },
  {
    title: 'Data Analyst',
    summary:
      'Coursework in statistics plus hands-on Pandas and SQL work make analytics a natural next step.',
    reasons: ['Pandas', 'SQL', 'Excel', 'Statistics'],
    alignedSkills: 6,
    totalSkills: 9,
  },
  {
    title: 'Machine Learning Engineer',
    summary:
      'A good long-term fit. Your ML coursework is a solid base; deployment and MLOps skills would close the gap.',
    reasons: ['Python', 'scikit-learn', 'NumPy'],
    alignedSkills: 5,
    totalSkills: 10,
  },
]

export type JobMatch = {
  id: string
  title: string
  company: string
  location: string
  type: string
  requiredSkills: string[]
  matchingSkills: string[]
}

export const jobMatches: JobMatch[] = [
  {
    id: 'sample-1',
    title: 'Junior Python Developer',
    company: 'Sample Company A',
    location: 'Bengaluru · Hybrid',
    type: 'Full-time',
    requiredSkills: ['Python', 'Django', 'REST APIs', 'PostgreSQL', 'Git', 'Docker'],
    matchingSkills: ['Python', 'REST APIs', 'PostgreSQL', 'Git'],
  },
  {
    id: 'sample-2',
    title: 'Data Analyst Intern',
    company: 'Sample Company B',
    location: 'Pune · On-site',
    type: 'Internship',
    requiredSkills: ['SQL', 'Excel', 'Pandas', 'Power BI', 'Statistics'],
    matchingSkills: ['SQL', 'Excel', 'Pandas', 'Statistics'],
  },
  {
    id: 'sample-3',
    title: 'ML Engineer – Graduate',
    company: 'Sample Company C',
    location: 'Remote',
    type: 'Full-time',
    requiredSkills: ['Python', 'TensorFlow', 'scikit-learn', 'MLOps', 'AWS', 'SQL'],
    matchingSkills: ['Python', 'scikit-learn', 'SQL'],
  },
]

export type SkillCategory = {
  category: string
  key: string
  skills: string[]
}

export const skillCategories: SkillCategory[] = [
  { category: 'Programming', key: 'programming', skills: ['Python', 'Java', 'C++', 'JavaScript', 'SQL', 'Bash', 'TypeScript'] },
  { category: 'Data & ML', key: 'data', skills: ['Pandas', 'NumPy', 'scikit-learn', 'Statistics', 'Matplotlib', 'Excel'] },
  { category: 'Web & Tools', key: 'tools', skills: ['Flask', 'REST APIs', 'Git', 'PostgreSQL', 'Linux', 'Postman'] },
  { category: 'Soft Skills', key: 'soft', skills: ['Communication', 'Teamwork', 'Problem Solving', 'Leadership', 'Time Management'] },
]

export type LearningItem = {
  title: string
  provider: string
  progress: number
  modules: string
}

export const learningProgress: LearningItem[] = [
  { title: 'Docker Fundamentals', provider: 'Recommended path', progress: 72, modules: '8 of 11 modules' },
  { title: 'Django for Beginners', provider: 'Recommended path', progress: 45, modules: '5 of 11 modules' },
  { title: 'Power BI Essentials', provider: 'Recommended path', progress: 30, modules: '3 of 10 modules' },
  { title: 'Intro to MLOps', provider: 'Recommended path', progress: 12, modules: '1 of 8 modules' },
]

export const notifications = [
  { title: 'Resume feedback ready', body: 'Your latest sample resume analysis has 3 suggestions.', time: '2h ago' },
  { title: 'New interview set', body: 'Python technical round – 10 practice questions added.', time: 'Yesterday' },
  { title: 'Learning reminder', body: 'Continue “Docker Fundamentals” – module 9.', time: '2 days ago' },
]
