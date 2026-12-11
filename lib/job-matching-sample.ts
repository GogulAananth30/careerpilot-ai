export const experienceLevels = ['Beginner', 'Intermediate', 'Advanced'] as const
export const jobCategories = ['Software Development', 'Data Science', 'AI & ML', 'Data Engineering'] as const

export type ExperienceLevel = (typeof experienceLevels)[number]
export type JobCategory = (typeof jobCategories)[number]

export type JobRole = {
  id: string
  title: string
  company: string
  location: string
  level: ExperienceLevel
  category: JobCategory
  description: string
  requiredSkills: string[]
  suggestions: string[]
}

export const studentSkills = [
  'Python', 'Java', 'JavaScript', 'TypeScript', 'SQL', 'Flask', 'Django', 'React', 'Node.js', 'Express',
  'scikit-learn', 'Pandas', 'NumPy', 'Statistics', 'Excel', 'MySQL', 'PostgreSQL', 'MongoDB', 'Git', 'Docker', 'Linux', 'REST APIs',
]

export const STRONG_MATCH_THRESHOLD = 70

export const jobRoles: JobRole[] = [
  {
    id: 'python-developer',
    title: 'Python Developer',
    company: 'Sample Company A',
    location: 'Bengaluru · Hybrid',
    level: 'Beginner',
    category: 'Software Development',
    description:
      'Build and maintain backend services and REST APIs in Python. Work with a senior engineer on database design, testing and deployment of internal tools.',
    requiredSkills: ['Python', 'Django', 'REST APIs', 'PostgreSQL', 'Git', 'Docker', 'Unit Testing'],
    suggestions: [
      'Add unit tests with pytest to one of your existing Flask or Django projects.',
      'Mention the REST endpoints you designed and how they are documented.',
    ],
  },
  {
    id: 'data-analyst',
    title: 'Data Analyst',
    company: 'Sample Company B',
    location: 'Pune · On-site',
    level: 'Beginner',
    category: 'Data Science',
    description:
      'Turn raw business data into reports and dashboards. Write SQL queries, clean datasets in Python and present findings to non-technical teams.',
    requiredSkills: ['SQL', 'Excel', 'Pandas', 'Power BI', 'Statistics', 'Data Visualization'],
    suggestions: [
      'Build one Power BI or Tableau dashboard from a public dataset and link it on your resume.',
      'Show a chart-heavy notebook to demonstrate data visualization skills.',
    ],
  },
  {
    id: 'ml-engineer',
    title: 'Machine Learning Engineer',
    company: 'Sample Company C',
    location: 'Remote',
    level: 'Advanced',
    category: 'AI & ML',
    description:
      'Train, evaluate and deploy machine learning models to production. Own the pipeline from feature engineering to monitoring model performance.',
    requiredSkills: ['Python', 'scikit-learn', 'TensorFlow', 'MLOps', 'AWS', 'SQL', 'Docker'],
    suggestions: [
      'Complete a TensorFlow or PyTorch project that goes beyond scikit-learn models.',
      'Deploy a model behind an API on a cloud free tier to show basic MLOps.',
      'An AWS Cloud Practitioner certificate would cover the cloud requirement.',
    ],
  },
  {
    id: 'full-stack-developer',
    title: 'Full Stack Developer',
    company: 'Sample Company D',
    location: 'Hyderabad · Hybrid',
    level: 'Intermediate',
    category: 'Software Development',
    description:
      'Ship features across a React frontend and Node.js backend. Collaborate with designers and write clean, tested code for a customer-facing web app.',
    requiredSkills: ['JavaScript', 'TypeScript', 'React', 'Node.js', 'Express', 'MongoDB', 'Git', 'Next.js'],
    suggestions: [
      'Rebuild one React project with Next.js to cover the missing framework.',
      'Highlight a project where you built both the UI and the API.',
    ],
  },
  {
    id: 'data-engineer',
    title: 'Junior Data Engineer',
    company: 'Sample Company E',
    location: 'Chennai · On-site',
    level: 'Intermediate',
    category: 'Data Engineering',
    description:
      'Design and maintain data pipelines that move data from source systems into a warehouse. Ensure data quality and schedule batch jobs.',
    requiredSkills: ['Python', 'SQL', 'Apache Spark', 'Airflow', 'PostgreSQL', 'Linux', 'Data Warehousing'],
    suggestions: [
      'Build a small ETL pipeline orchestrated with Airflow and document it on GitHub.',
      'Learn Spark basics through a free course and process a large public dataset.',
    ],
  },
  {
    id: 'ai-research-intern',
    title: 'AI Research Intern',
    company: 'Sample Company F',
    location: 'Remote',
    level: 'Intermediate',
    category: 'AI & ML',
    description:
      'Support researchers with experiments on language and vision models. Reproduce papers, run benchmarks and summarise results.',
    requiredSkills: ['Python', 'PyTorch', 'NumPy', 'Statistics', 'Deep Learning', 'Git'],
    suggestions: [
      'Reproduce a well-known deep learning paper in PyTorch and write up your results.',
      'Add relevant coursework in deep learning or linear algebra to your resume.',
    ],
  },
]

export function getSkillOverlap(job: JobRole, skills: string[] = studentSkills) {
  const matching = job.requiredSkills.filter((s) => skills.includes(s))
  const missing = job.requiredSkills.filter((s) => !skills.includes(s))
  const score = Math.round((matching.length / job.requiredSkills.length) * 100)
  return { matching, missing, score }
}
