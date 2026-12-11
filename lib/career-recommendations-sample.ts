export const CAREER_CATEGORIES = ['Software Development', 'Data Science', 'AI & ML'] as const
export type CareerCategory = (typeof CAREER_CATEGORIES)[number]

export const STUDENT_PROFILE = {
  name: 'Aarav Sharma',
  education: 'B.E. Computer Science (AI & ML)',
  institution: 'Sample Institute of Technology · Final year',
  experienceLevel: 'Entry level · 1 internship (6 months)',
  skills: [
    'Python',
    'Java',
    'JavaScript',
    'SQL',
    'Flask',
    'React',
    'Node.js',
    'Git',
    'Pandas',
    'NumPy',
    'scikit-learn',
    'Statistics',
    'HTML & CSS',
    'REST APIs',
  ],
  interests: ['Backend development', 'Data analysis', 'Applied machine learning', 'Building web apps'],
  projects: [
    'Student attendance REST API (Flask + MySQL)',
    'Sales dashboard with Pandas',
    'House price prediction model (scikit-learn)',
    'Campus events web app (React + Node.js)',
  ],
} as const

const normalizeSkill = (skill: string) => skill.trim().toLowerCase()
const PROFILE_SKILLS = new Set<string>(STUDENT_PROFILE.skills.map(normalizeSkill))

export type RoadmapStage = { title: string; detail: string }

export type CareerRecommendation = {
  id: string
  title: string
  category: CareerCategory
  description: string
  whyRecommended: string
  requiredSkills: string[]
  additionalSkills: string[]
  explanation: {
    skills: string
    education: string
    interests: string
    projects: string
  }
  overview: string
  responsibilities: string[]
  roadmap: RoadmapStage[]
  interviewTopics: string[]
}

export const CAREER_RECOMMENDATIONS: CareerRecommendation[] = [
  {
    id: 'python-developer',
    title: 'Python Developer',
    category: 'Software Development',
    description: 'Build backend services, APIs and automation tools using Python and its web frameworks.',
    whyRecommended:
      'Your strongest skills are Python, Flask and REST APIs, and your attendance API project is close to real backend work.',
    requiredSkills: ['Python', 'Flask', 'REST APIs', 'SQL', 'Git', 'Django', 'Unit Testing', 'Docker'],
    additionalSkills: ['FastAPI', 'Redis', 'CI/CD basics', 'Linux'],
    explanation: {
      skills: 'Python, Flask, SQL and REST APIs cover most of the core backend stack.',
      education: 'Your CS coursework includes data structures, databases and operating systems.',
      interests: 'You listed backend development as a primary interest.',
      projects: 'The Flask attendance API shows routing, authentication and database design.',
    },
    overview:
      'Python developers design, build and maintain server-side applications. Work ranges from web APIs to data pipelines and internal automation scripts.',
    responsibilities: [
      'Design and implement REST API endpoints',
      'Write and maintain database queries and migrations',
      'Write unit and integration tests',
      'Review code and fix production bugs',
      'Document services for other developers',
    ],
    roadmap: [
      { title: 'Django fundamentals', detail: 'Rebuild your Flask API in Django to learn its ORM, admin and auth.' },
      { title: 'Testing with pytest', detail: 'Add unit and integration tests to an existing project.' },
      { title: 'Docker basics', detail: 'Containerise your API with a database using Docker Compose.' },
      { title: 'Deploy a service', detail: 'Ship a small API to a free cloud tier with CI checks.' },
    ],
    interviewTopics: ['Python data structures', 'OOP and decorators', 'REST API design', 'SQL joins and indexing', 'Big-O complexity'],
  },
  {
    id: 'data-analyst',
    title: 'Data Analyst',
    category: 'Data Science',
    description: 'Turn raw data into reports, dashboards and insights that help teams make decisions.',
    whyRecommended:
      'You already work with SQL, Pandas and statistics, and your sales dashboard project mirrors everyday analyst tasks.',
    requiredSkills: ['SQL', 'Python', 'Pandas', 'Statistics', 'Excel', 'Power BI', 'Data Visualization'],
    additionalSkills: ['Tableau', 'A/B testing', 'Storytelling with data', 'Google Sheets'],
    explanation: {
      skills: 'SQL, Pandas and statistics are the core of most analyst roles.',
      education: 'Probability and statistics courses in your degree map directly to analysis work.',
      interests: 'Data analysis is one of your listed interests.',
      projects: 'Your sales dashboard project shows cleaning, aggregating and presenting data.',
    },
    overview:
      'Data analysts collect, clean and interpret data to answer business questions. They build dashboards and present findings to non-technical teams.',
    responsibilities: [
      'Write SQL queries to extract and combine data',
      'Clean and validate datasets',
      'Build and maintain dashboards',
      'Present findings to stakeholders',
      'Define and track key metrics',
    ],
    roadmap: [
      { title: 'Advanced SQL', detail: 'Practice window functions, CTEs and query optimisation.' },
      { title: 'Excel for analysis', detail: 'Learn pivot tables, lookups and basic charting.' },
      { title: 'Power BI dashboards', detail: 'Rebuild your sales dashboard in Power BI with filters.' },
      { title: 'Case study portfolio', detail: 'Publish two end-to-end analyses with written conclusions.' },
    ],
    interviewTopics: ['SQL window functions', 'Descriptive statistics', 'Hypothesis testing', 'Dashboard design', 'Case-study questions'],
  },
  {
    id: 'ml-engineer',
    title: 'Machine Learning Engineer',
    category: 'AI & ML',
    description: 'Build, evaluate and deploy machine learning models that run reliably in production.',
    whyRecommended:
      'Your AI & ML specialisation and scikit-learn project are a solid base; deep learning and deployment skills would close the gap.',
    requiredSkills: ['Python', 'NumPy', 'Pandas', 'scikit-learn', 'Statistics', 'TensorFlow', 'Deep Learning', 'MLOps', 'Docker'],
    additionalSkills: ['PyTorch', 'MLflow', 'FastAPI', 'Cloud basics (AWS or GCP)'],
    explanation: {
      skills: 'Python, NumPy, Pandas and scikit-learn cover the classical ML toolkit.',
      education: 'Your AI & ML specialisation covers machine learning theory and linear algebra.',
      interests: 'Applied machine learning is one of your listed interests.',
      projects: 'The house price prediction model shows feature engineering and model evaluation.',
    },
    overview:
      'Machine learning engineers take models from experiments to production. They own data pipelines, training, evaluation, deployment and monitoring.',
    responsibilities: [
      'Prepare features and training datasets',
      'Train and evaluate models',
      'Package models behind APIs',
      'Monitor model performance after release',
      'Collaborate with data scientists and backend engineers',
    ],
    roadmap: [
      { title: 'Deep learning fundamentals', detail: 'Learn neural networks, backpropagation and overfitting.' },
      { title: 'TensorFlow project', detail: 'Train an image classifier with data augmentation.' },
      { title: 'Model serving', detail: 'Serve a model behind an API in a Docker container.' },
      { title: 'MLOps basics', detail: 'Track experiments and version models with MLflow.' },
    ],
    interviewTopics: ['Bias-variance trade-off', 'Evaluation metrics', 'Gradient descent', 'Feature engineering', 'ML system design basics'],
  },
  {
    id: 'full-stack-developer',
    title: 'Full Stack Developer',
    category: 'Software Development',
    description: 'Build complete web applications, from the user interface to the server and database.',
    whyRecommended:
      'You have worked on both sides of the stack with React, Node.js and SQL in your campus events app.',
    requiredSkills: ['JavaScript', 'HTML & CSS', 'React', 'Node.js', 'SQL', 'Git', 'TypeScript', 'Next.js'],
    additionalSkills: ['Tailwind CSS', 'Authentication', 'Testing Library', 'Web accessibility'],
    explanation: {
      skills: 'JavaScript, React and Node.js cover the frontend and backend of a web app.',
      education: 'Web technologies and database courses support full stack work.',
      interests: 'You listed building web apps as an interest.',
      projects: 'The campus events app combines a React UI with a Node.js API.',
    },
    overview:
      'Full stack developers build features end to end. They work on UI components, server logic, databases and deployment.',
    responsibilities: [
      'Build responsive user interfaces',
      'Develop server endpoints and business logic',
      'Design database schemas',
      'Integrate third-party services',
      'Improve performance and accessibility',
    ],
    roadmap: [
      { title: 'TypeScript', detail: 'Convert your campus events app to TypeScript.' },
      { title: 'Next.js', detail: 'Learn routing, server components and data fetching.' },
      { title: 'Authentication', detail: 'Add sign-up, login and protected pages to a project.' },
      { title: 'Deploy and test', detail: 'Deploy the app and add component tests.' },
    ],
    interviewTopics: ['JavaScript closures and promises', 'React state and hooks', 'HTTP and REST', 'Database design', 'Web performance'],
  },
]

export function getCareerCoverage(career: CareerRecommendation) {
  const have = career.requiredSkills.filter((skill) => PROFILE_SKILLS.has(normalizeSkill(skill)))
  const missing = career.requiredSkills.filter((skill) => !PROFILE_SKILLS.has(normalizeSkill(skill)))
  const coverage = Math.round((have.length / career.requiredSkills.length) * 100)
  return { have, missing, coverage }
}
