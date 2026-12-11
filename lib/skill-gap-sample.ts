export type Priority = 'High' | 'Medium' | 'Low'

export type MissingSkill = {
  name: string
  priority: Priority
  reason: string
}

export type RoadmapStep = {
  id: string
  stage: string
  skill: string
  description: string
  duration: string
  resource: string
  initialProgress: number
}

export type CareerGapProfile = {
  id: string
  title: string
  summary: string
  required: string[]
  missing: MissingSkill[]
  recommended: string[]
  roadmap: RoadmapStep[]
}

export const SAMPLE_USER_SKILLS = [
  'Python',
  'Java',
  'JavaScript',
  'TypeScript',
  'SQL',
  'Flask',
  'Django',
  'React',
  'Node.js',
  'Express',
  'MongoDB',
  'PostgreSQL',
  'Git',
  'Docker',
  'REST APIs',
  'Pandas',
  'NumPy',
  'Excel',
  'Statistics',
  'scikit-learn',
] as const

export const CAREER_GAP_PROFILES: CareerGapProfile[] = [
  {
    id: 'python-developer',
    title: 'Python Developer',
    summary: 'Backend services and APIs built with Python frameworks.',
    required: ['Python', 'Django', 'Flask', 'REST APIs', 'PostgreSQL', 'Git', 'Docker', 'Unit Testing', 'Linux', 'Celery'],
    missing: [
      {
        name: 'Unit Testing',
        priority: 'High',
        reason: 'Almost every backend job asks for pytest experience, and interviewers often check how you test your code.',
      },
      {
        name: 'Linux',
        priority: 'Medium',
        reason: 'Python services usually run on Linux servers, so basic shell and process skills help with deployment and debugging.',
      },
      {
        name: 'Celery',
        priority: 'Low',
        reason: 'Useful for background jobs such as sending emails, but many teams teach it on the job.',
      },
    ],
    recommended: ['FastAPI', 'Redis', 'CI/CD', 'AWS Basics'],
    roadmap: [
      {
        id: 'py-1',
        stage: 'Stage 1 · Foundations',
        skill: 'Unit Testing with pytest',
        description: 'Write tests for an existing Flask or Django project, including fixtures and mocking external calls.',
        duration: '2 weeks',
        resource: 'Demo resource: "pytest for Beginners" course (sample)',
        initialProgress: 40,
      },
      {
        id: 'py-2',
        stage: 'Stage 2 · Core skills',
        skill: 'Linux Command Line',
        description: 'Navigate the file system, manage processes and permissions, and read server logs.',
        duration: '1 week',
        resource: 'Demo resource: "Linux Essentials" interactive lab (sample)',
        initialProgress: 0,
      },
      {
        id: 'py-3',
        stage: 'Stage 3 · Advanced',
        skill: 'Background Tasks with Celery',
        description: 'Add a Celery worker with Redis to process long-running jobs outside the request cycle.',
        duration: '1 week',
        resource: 'Demo resource: "Async Jobs in Python" tutorial series (sample)',
        initialProgress: 0,
      },
    ],
  },
  {
    id: 'data-analyst',
    title: 'Data Analyst',
    summary: 'Turn business data into reports, dashboards and decisions.',
    required: ['SQL', 'Excel', 'Python', 'Pandas', 'Statistics', 'Power BI', 'Data Visualization', 'Tableau'],
    missing: [
      {
        name: 'Power BI',
        priority: 'High',
        reason: 'Most entry-level analyst roles in India list Power BI, and it is the main way teams share dashboards.',
      },
      {
        name: 'Data Visualization',
        priority: 'High',
        reason: 'Choosing the right chart and telling a clear story is what turns analysis into a decision.',
      },
      {
        name: 'Tableau',
        priority: 'Low',
        reason: 'Some companies use Tableau instead of Power BI. Learn it once you are comfortable with one BI tool.',
      },
    ],
    recommended: ['A/B Testing', 'Google Analytics', 'Matplotlib', 'Business Communication'],
    roadmap: [
      {
        id: 'da-1',
        stage: 'Stage 1 · Foundations',
        skill: 'Data Visualization Principles',
        description: 'Learn chart selection, colour use and layout so each chart answers one clear question.',
        duration: '1 week',
        resource: 'Demo resource: "Storytelling with Data" reading notes (sample)',
        initialProgress: 60,
      },
      {
        id: 'da-2',
        stage: 'Stage 2 · Core skills',
        skill: 'Power BI Dashboards',
        description: 'Connect a dataset, build a data model and publish an interactive sales dashboard.',
        duration: '3 weeks',
        resource: 'Demo resource: "Power BI Fundamentals" learning path (sample)',
        initialProgress: 10,
      },
      {
        id: 'da-3',
        stage: 'Stage 3 · Advanced',
        skill: 'Tableau Basics',
        description: 'Rebuild your Power BI dashboard in Tableau to compare the two tools.',
        duration: '2 weeks',
        resource: 'Demo resource: "Tableau Public Starter" guide (sample)',
        initialProgress: 0,
      },
    ],
  },
  {
    id: 'ml-engineer',
    title: 'Machine Learning Engineer',
    summary: 'Train, deploy and monitor machine learning models in production.',
    required: ['Python', 'NumPy', 'Pandas', 'scikit-learn', 'Statistics', 'Docker', 'SQL', 'TensorFlow', 'Deep Learning', 'MLOps', 'AWS'],
    missing: [
      {
        name: 'Deep Learning',
        priority: 'High',
        reason: 'Neural networks are central to most ML roles today, from vision to language models.',
      },
      {
        name: 'TensorFlow',
        priority: 'High',
        reason: 'A deep learning framework is required to build and train neural networks beyond classic models.',
      },
      {
        name: 'MLOps',
        priority: 'Medium',
        reason: 'Companies need models that stay reliable after deployment, which means versioning, monitoring and pipelines.',
      },
      {
        name: 'AWS',
        priority: 'Low',
        reason: 'Cloud skills help with deployment, but the specific provider varies, so basics are enough to start.',
      },
    ],
    recommended: ['PyTorch', 'MLflow', 'FastAPI', 'Kubernetes Basics'],
    roadmap: [
      {
        id: 'ml-1',
        stage: 'Stage 1 · Foundations',
        skill: 'Deep Learning Fundamentals',
        description: 'Understand neural networks, backpropagation, loss functions and overfitting.',
        duration: '4 weeks',
        resource: 'Demo resource: "Neural Networks from Scratch" course (sample)',
        initialProgress: 25,
      },
      {
        id: 'ml-2',
        stage: 'Stage 2 · Core skills',
        skill: 'TensorFlow & Keras',
        description: 'Build and train an image classifier, then tune it with callbacks and data augmentation.',
        duration: '3 weeks',
        resource: 'Demo resource: "TensorFlow Developer" practice track (sample)',
        initialProgress: 0,
      },
      {
        id: 'ml-3',
        stage: 'Stage 3 · Deployment',
        skill: 'MLOps Basics',
        description: 'Track experiments, version models and serve one behind an API with Docker.',
        duration: '3 weeks',
        resource: 'Demo resource: "MLOps Zero to One" workshop (sample)',
        initialProgress: 0,
      },
      {
        id: 'ml-4',
        stage: 'Stage 4 · Cloud',
        skill: 'AWS Cloud Practitioner',
        description: 'Learn core AWS services such as EC2, S3 and IAM, and deploy your model API.',
        duration: '2 weeks',
        resource: 'Demo resource: "AWS Cloud Basics" video series (sample)',
        initialProgress: 0,
      },
    ],
  },
  {
    id: 'full-stack-developer',
    title: 'Full Stack Developer',
    summary: 'Build complete web applications from interface to database.',
    required: ['JavaScript', 'TypeScript', 'React', 'Node.js', 'Express', 'MongoDB', 'Git', 'Next.js', 'Tailwind CSS', 'Testing'],
    missing: [
      {
        name: 'Next.js',
        priority: 'High',
        reason: 'Many React roles now expect Next.js for routing, server rendering and production-ready apps.',
      },
      {
        name: 'Testing',
        priority: 'Medium',
        reason: 'Component and API tests show you can ship changes safely, which teams value in code reviews.',
      },
      {
        name: 'Tailwind CSS',
        priority: 'Low',
        reason: 'A popular styling approach that is quick to learn once you know CSS well.',
      },
    ],
    recommended: ['GraphQL', 'Web Accessibility', 'CI/CD', 'System Design Basics'],
    roadmap: [
      {
        id: 'fs-1',
        stage: 'Stage 1 · Foundations',
        skill: 'Next.js App Router',
        description: 'Rebuild one of your React projects with Next.js routes, layouts and server components.',
        duration: '3 weeks',
        resource: 'Demo resource: "Next.js Learn" walkthrough (sample)',
        initialProgress: 35,
      },
      {
        id: 'fs-2',
        stage: 'Stage 2 · Core skills',
        skill: 'Testing with Vitest & Testing Library',
        description: 'Write unit tests for components and integration tests for your Express API.',
        duration: '2 weeks',
        resource: 'Demo resource: "Testing JavaScript Apps" course (sample)',
        initialProgress: 0,
      },
      {
        id: 'fs-3',
        stage: 'Stage 3 · Polish',
        skill: 'Tailwind CSS',
        description: 'Restyle a project with utility classes and build a small reusable component set.',
        duration: '1 week',
        resource: 'Demo resource: "Tailwind in Practice" mini-course (sample)',
        initialProgress: 0,
      },
    ],
  },
]

export function getCareerGapProfile(id: string) {
  return CAREER_GAP_PROFILES.find((profile) => profile.id === id)
}

export const PRIORITY_ORDER: Priority[] = ['High', 'Medium', 'Low']
