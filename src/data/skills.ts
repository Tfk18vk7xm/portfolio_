export type Proficiency = 'working' | 'applied' | 'foundational'

export interface Skill {
  name: string
  level: Proficiency
  note?: string
}

export interface SkillGroup {
  id: string
  title: string
  description: string
  skills: Skill[]
}

/** Honest proficiency labels — not invented seniority. */
export const proficiencyLegend: Record<
  Proficiency,
  { label: string; description: string }
> = {
  working: {
    label: 'Working',
    description: 'Used hands-on in projects or labs; can explain and implement with reference.',
  },
  applied: {
    label: 'Applied',
    description: 'Applied in structured projects with measurable outcomes in a lab/portfolio context.',
  },
  foundational: {
    label: 'Foundational',
    description: 'Solid conceptual understanding; deepening through certification study and practice.',
  },
}

export const skillGroups: SkillGroup[] = [
  {
    id: 'cloud',
    title: 'Cloud',
    description: 'Azure-first cloud fundamentals and administration concepts.',
    skills: [
      { name: 'Microsoft Azure', level: 'foundational', note: 'AZ-900 certified path; AZ-104 in progress' },
      { name: 'Azure administration concepts', level: 'foundational' },
      { name: 'Cloud fundamentals (IaaS / PaaS / networking basics)', level: 'foundational' },
    ],
  },
  {
    id: 'devops',
    title: 'DevOps',
    description: 'Delivery workflows, automation and reliability practices.',
    skills: [
      { name: 'DevOps workflows & culture', level: 'applied' },
      { name: 'Azure DevOps concepts', level: 'foundational' },
      { name: 'Infrastructure as Code concepts', level: 'foundational', note: 'Learning / applying patterns' },
      { name: 'Deployment workflows', level: 'applied' },
      { name: 'Linux administration basics', level: 'working' },
    ],
  },
  {
    id: 'cicd',
    title: 'CI/CD',
    description: 'Automated test, build, scan and publish pipelines.',
    skills: [
      { name: 'GitHub Actions', level: 'applied' },
      { name: 'Pipeline design (test → build → publish)', level: 'applied' },
      { name: 'GitHub Container Registry (GHCR)', level: 'working' },
    ],
  },
  {
    id: 'containers',
    title: 'Containers',
    description: 'Local multi-service environments and image workflows.',
    skills: [
      { name: 'Docker', level: 'applied' },
      { name: 'Docker Compose', level: 'applied' },
      { name: 'Nginx reverse proxy (lab)', level: 'working' },
    ],
  },
  {
    id: 'infrastructure',
    title: 'Infrastructure',
    description: 'Service topology, networking edges and data stores in labs.',
    skills: [
      { name: 'PostgreSQL (lab deployments)', level: 'working' },
      { name: 'Nginx', level: 'working' },
      { name: 'Multi-service Compose stacks', level: 'applied' },
    ],
  },
  {
    id: 'programming',
    title: 'Programming',
    description: 'Application and automation languages used in projects and internship work.',
    skills: [
      { name: 'Python', level: 'applied' },
      { name: 'FastAPI', level: 'working' },
      { name: 'Java', level: 'working', note: 'Internship / REST APIs' },
      { name: 'Spring Boot', level: 'working', note: 'Internship' },
      { name: 'Node.js / Express', level: 'working', note: 'Lab project' },
      { name: 'SQL / database integration', level: 'working' },
      { name: 'Git & GitHub', level: 'applied' },
    ],
  },
  {
    id: 'mlops',
    title: 'MLOps',
    description: 'Experiment tracking and model workflow foundations.',
    skills: [
      { name: 'scikit-learn', level: 'applied' },
      { name: 'MLflow experiment tracking', level: 'working' },
      { name: 'pandas & preprocessing', level: 'applied' },
      { name: 'Logistic Regression baselines', level: 'applied' },
      { name: 'Train / validation / test discipline', level: 'applied' },
    ],
  },
  {
    id: 'monitoring',
    title: 'Monitoring',
    description: 'Metrics, dashboards and alerting in a production-style lab.',
    skills: [
      { name: 'Prometheus', level: 'working' },
      { name: 'Grafana', level: 'working' },
      { name: 'Alertmanager', level: 'working' },
      { name: 'Exporters (lab stack)', level: 'working' },
    ],
  },
  {
    id: 'security',
    title: 'Security',
    description: 'Shift-left scanning integrated into CI.',
    skills: [
      { name: 'Bandit (Python SAST)', level: 'working' },
      { name: 'pip-audit', level: 'working' },
      { name: 'Trivy image scanning', level: 'working' },
      { name: 'API authentication & security concepts', level: 'working', note: 'Internship exposure' },
    ],
  },
]
