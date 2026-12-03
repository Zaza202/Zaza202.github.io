// All content comes from Mohamed_Mahfouz_AI_DevOps_CV.pdf

export const profile = {
  name: ['Mohamed', 'Mahfouz'],
  role: 'AI & DevOps Engineer',
  location: 'New Cairo, Egypt',
  phone: '+20 10 6108 6891',
  email: 'mohamedaladdin02@gmail.com',
  linkedin: 'linkedin.com/in/mohamed-mahfouz-85a9b2226',
  summary:
    'AI engineering graduate from Galala University working across machine learning, software development and DevOps. I build predictive models on large datasets, tune CI/CD pipelines, and have shipped with Valeo as an AI engineer and with IBM as a DevOps and software engineer.',
  languages: [
    ['Arabic', 'Native'],
    ['English', 'Fluent'],
  ],
}

// Where a skill was actually used. Keys are referenced by skills and experience below.
export const sources = {
  valeo: 'Valeo, AI Engineer Intern (2025)',
  outlier: 'Outlier AI, AI Data Trainer & Reviewer (2024 – now)',
  ibmDevops: 'IBM, DevOps Engineer Intern (2024)',
  ibmDev: 'IBM, Software Developer Intern (2023)',
  sov: 'Style-O-Verse, graduation project',
  summary: 'Core strength',
  toolkit: 'Day-to-day toolkit',
  cert: 'Certificate',
}

// Each row of the marquee. dir: 1 = drifts left, -1 = drifts right. wdth = resting font width.
export const skillRows = [
  {
    label: 'Code',
    dir: 1,
    wdth: 125,
    skills: [
      { name: 'Python', proof: [['sov', 'FastAPI backend with 78 REST endpoints'], ['summary', 'Main language alongside C++']] },
      { name: 'C++', proof: [['summary', 'Main language alongside Python']] },
      { name: 'SQL', proof: [['toolkit', 'Querying and modelling data']] },
      { name: 'Bash', proof: [['toolkit', 'Shell scripting and automation']] },
      { name: 'YAML', proof: [['toolkit', 'Pipeline and deployment config']] },
      { name: 'Dockerfile', proof: [['toolkit', 'Container image builds']] },
    ],
  },
  {
    label: 'DevOps & cloud',
    dir: -1,
    wdth: 68,
    skills: [
      { name: 'Docker', proof: [['ibmDevops', 'Containerised the Cura healthcare app'], ['cert', 'Containers with Docker, Kubernetes & OpenShift (IBM)']] },
      { name: 'Kubernetes', proof: [['ibmDevops', 'Scalable container management for Cura'], ['cert', 'Containers with Docker, Kubernetes & OpenShift (IBM)']] },
      { name: 'CI/CD', proof: [['ibmDevops', 'Designed and optimised build, test and deploy pipelines'], ['cert', 'Continuous Integration and Continuous Delivery (IBM)']] },
      { name: 'OpenShift', proof: [['cert', 'Containers with Docker, Kubernetes & OpenShift (IBM)']] },
      { name: 'GitHub Actions', proof: [['toolkit', 'Pipeline automation']] },
      { name: 'GitLab CI/CD', proof: [['toolkit', 'Pipeline automation']] },
      { name: 'Podman', proof: [['toolkit', 'Daemonless containers']] },
      { name: 'AWS', proof: [['cert', 'Cloud Foundations, AWS Academy']] },
      { name: 'GCP', proof: [['toolkit', 'Cloud hosting']] },
      { name: 'Prometheus', proof: [['toolkit', 'Metrics and alerting']] },
      { name: 'Grafana', proof: [['toolkit', 'Monitoring dashboards']] },
      { name: 'Microservices', proof: [['cert', 'Application Development using Microservices and Serverless (IBM)']] },
    ],
  },
  {
    label: 'AI & machine learning',
    dir: 1,
    wdth: 110,
    skills: [
      { name: 'Machine learning', proof: [['summary', 'Predictive modelling on large datasets'], ['sov', 'Outfit-ranking model, CP-AUC 0.60 → 0.82']] },
      { name: 'Transformers', proof: [['sov', 'Custom set-attention OutfitTransformer, ~20M parameters on FashionSigLIP']] },
      { name: 'Computer vision', proof: [['sov', 'GroundingDINO → SAM2 → ViTMatte garment cut-out pipeline']] },
      { name: 'LLMs', proof: [['sov', 'Gemini and Azure OpenAI for a stylist chatbot and virtual try-on'], ['outlier', 'Reviewed datasets used for LLM fine-tuning']] },
      { name: 'AI agents', proof: [['valeo', 'Project-management agent for timelines, charts and resourcing'], ['sov', 'Agentic stylist chatbot']] },
      { name: 'Vector search', proof: [['sov', '1,536-d image + text embeddings served from Qdrant']] },
      { name: 'Prompt crafting', proof: [['outlier', '100+ training and annotation tasks, promoted to reviewer']] },
      { name: 'Data annotation', proof: [['outlier', 'Flagged inaccuracies to raise training-data quality']] },
    ],
  },
  {
    label: 'Product & delivery',
    dir: -1,
    wdth: 85,
    skills: [
      { name: 'FastAPI', proof: [['sov', '78 endpoints, JWT auth, role-based access']] },
      { name: 'Flutter', proof: [['sov', 'Arabic-first iOS and Android app']] },
      { name: 'React', proof: [['sov', 'Admin dashboard']] },
      { name: 'Celery + Redis', proof: [['sov', 'Background jobs for the AI pipeline']] },
      { name: 'Qdrant', proof: [['sov', 'Vector database for outfit search']] },
      { name: 'Testing', proof: [['ibmDev', 'Functional and UX testing on Cleopatra'], ['cert', 'Test and Behavior Driven Development (IBM)']] },
      { name: 'System integration', proof: [['ibmDev', 'Integrated platform modules on Cleopatra']] },
      { name: 'Agile & Scrum', proof: [['cert', 'Agile Development and Scrum (IBM)']] },
      { name: 'Jira', proof: [['toolkit', 'Sprint planning and tracking']] },
      { name: 'Postman', proof: [['toolkit', 'API testing']] },
      { name: 'GitHub', proof: [['toolkit', 'Version control and reviews']] },
    ],
  },
]

export const experience = [
  {
    id: 'valeo',
    year: '2025',
    company: 'Valeo',
    role: 'AI Engineer Intern',
    project: 'AI project-management agent',
    points: [
      'Helped build an agent that automatically drafts project timelines, visual charts and resource-distribution plans.',
      'Gathered requirements with project managers across several departments so the agent fit each team’s way of working.',
    ],
    tags: ['AI agents', 'Requirements gathering'],
  },
  {
    id: 'outlier',
    year: '2024 – now',
    company: 'Outlier AI',
    role: 'Freelance AI Data Trainer & Reviewer',
    project: 'Remote',
    points: [
      'Completed 100+ training and annotation tasks, from prompt crafting to verifying model output in language and logic, and was promoted to reviewer.',
      'Reviewed peer annotations and flagged inaccuracies, improving the datasets used to fine-tune LLMs.',
    ],
    tags: ['LLMs', 'Prompt crafting', 'Data annotation'],
  },
  {
    id: 'ibmDevops',
    year: '2024',
    company: 'IBM',
    role: 'DevOps Engineer Intern',
    project: 'Cura, a healthcare web and mobile app',
    points: [
      'Designed and optimised CI/CD pipelines that automate build, test and deployment.',
      'Brought in Docker and Kubernetes for scalable, containerised application management.',
      'Automated deployments and worked with cross-functional teams on reliability.',
    ],
    tags: ['CI/CD', 'Docker', 'Kubernetes', 'Deployment automation'],
  },
  {
    id: 'ibmDev',
    year: '2023',
    company: 'IBM',
    role: 'Software Developer Intern',
    project: 'Cleopatra, a tourism platform for Egypt',
    points: [
      'Ran rigorous testing so features and user experience met a high bar.',
      'Integrated platform modules for smooth system performance.',
      'Built features such as interactive guides with a multidisciplinary team.',
    ],
    tags: ['Testing', 'System integration', 'Team delivery'],
  },
]

export const project = {
  name: 'Style-O-Verse',
  kind: 'AI fashion platform, graduation project',
  intro:
    'An Arabic-first fashion platform that cuts garments out of photos, ranks outfits with a custom model, and lets people chat with an AI stylist and try clothes on virtually.',
  figures: [
    ['0.60 → 0.82', 'Outfit-ranking CP-AUC (+35%)'],
    ['~57K', 'Lines of code across app, API and dashboard'],
    ['78', 'REST endpoints in the FastAPI backend'],
    ['~20M', 'Parameters in the OutfitTransformer'],
  ],
  pipeline: ['Photo', 'GroundingDINO', 'SAM2', 'ViTMatte', 'Garment cut-out'],
  stack: ['Flutter', 'FastAPI', 'React', 'Qdrant', 'Celery + Redis', 'Gemini', 'Azure OpenAI', 'FashionSigLIP'],
}

export const education = [
  { years: '2021 – 2026', school: 'Galala University', detail: 'B.Eng. in Artificial Intelligence Engineering, GPA 3.2 / 4.0 (Very Good)', place: 'Galala, Suez' },
  { years: '2008 – 2020', school: 'St. George College', detail: 'High school diploma', place: 'Nasr City, Cairo' },
]

export const certificates = {
  'IBM on Coursera': [
    'IBM Applied DevOps Engineering Professional Certificate',
    'Introduction to DevOps',
    'Continuous Integration and Continuous Delivery (CI/CD)',
    'Introduction to Containers with Docker, Kubernetes & OpenShift',
    'Introduction to Cloud Computing',
    'Application Development using Microservices and Serverless',
    'Application Security for Developers and DevOps Professionals',
    'Introduction to Test and Behavior Driven Development',
    'Introduction to Agile Development and Scrum',
    'DevOps Capstone Project',
    'Introduction to AI',
  ],
  Other: [
    'Cloud Foundations, AWS Academy',
    'CCNA, Cisco Networking Academy',
    'What is innovation?, Arizona State University',
    'FDTC, Galala University',
  ],
}

export const activities = [
  ['IEEE Xtreme', 'AAST, 2022'],
  ['Egyptian Collegiate Programming Contest (ECPC)', 'AAST Alexandria, 2023 and 2024'],
  ['IVolunteer', 'Board member of a Ramadan-bag initiative'],
]

// Rows of the kinetic marquee: one headline skill per row, each with its own lit colour.
// `name` must match a skill above so selecting it shows the evidence.
export const featured = [
  { name: 'Python', label: 'Python', color: '#ffffff' },
  { name: 'Kubernetes', label: 'Kubernetes', color: '#2ee6a8' },
  { name: 'Docker', label: 'Docker', color: '#ff8a3d' },
  { name: 'AI agents', label: 'AI agents', color: '#ffd23f' },
  { name: 'CI/CD', label: 'CI/CD', color: '#3ddc5f' },
  { name: 'LLMs', label: 'LLMs', color: '#ff6b81' },
  { name: 'FastAPI', label: 'FastAPI', color: '#b69cff' },
  { name: 'AWS', label: 'AWS', color: '#ffffff' },
]

// Blog posts, newest first. The blog page shows an empty state while this list is empty.
// Add a post like this (slug: lowercase letters, digits and hyphens only):
// {
//   slug: 'my-first-post',
//   title: 'What I learned containerising a healthcare app',
//   date: '2026-12-10',
//   summary: 'One or two sentences shown in the post list.',
//   tags: ['DevOps', 'Docker'],
//   body: ['First paragraph…', 'Second paragraph…'],
// },
export const posts = []
