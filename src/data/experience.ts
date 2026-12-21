export type ExperienceKind = 'internship' | 'professional' | 'education'

export interface ExperienceItem {
  id: string
  kind: ExperienceKind
  role: string
  organization: string
  location: string
  period: string
  summary: string
  highlights: string[]
  stack: string[]
  disclaimer?: string
}

/**
 * Experience entries use clearly marked placeholders where exact employer
 * names, dates or metrics are unknown. Do not invent production metrics.
 */
export const experience: ExperienceItem[] = [
  {
    id: 'devops-reliability',
    kind: 'professional',
    role: 'DevOps & Reliability Engineering Experience',
    organization: '[ORGANIZATION / TEAM NAME]',
    location: '[City, Country]',
    period: '[Start – End or Present]',
    summary:
      'Hands-on exposure to DevOps and reliability engineering practices — supporting delivery workflows, environment consistency and operational awareness. Replace this block with your exact employer, dates and approved accomplishments.',
    highlights: [
      'Contributed to DevOps and reliability-oriented work involving automation-minded delivery and operational hygiene.',
      'Worked with Linux-based tooling, version control and cloud/DevOps concepts aligned to modern platform practices.',
      'Collaborated around deployment workflows and the operational mindset expected in SRE-adjacent teams.',
    ],
    stack: ['Linux', 'Git', 'DevOps practices', 'Cloud fundamentals'],
    disclaimer:
      'Placeholder employer/dates — update with verified details before sharing with recruiters.',
  },
  {
    id: 'software-intern',
    kind: 'internship',
    role: 'Software Development Intern',
    organization: '[INTERNSHIP COMPANY NAME]',
    location: '[City, Country]',
    period: '[Start – End]',
    summary:
      'Software development internship focused on Java backend services, Spring Boot REST APIs, SAP-related integrations, authentication, database integration and API security concepts.',
    highlights: [
      'Built and worked with Spring Boot REST APIs as part of application integration workflows.',
      'Gained exposure to SAP integration patterns and how enterprise systems exchange data via APIs.',
      'Implemented and reasoned about authentication flows, database integration and API security practices.',
      'Collaborated in a delivery setting using Git-based workflows and backend engineering conventions.',
    ],
    stack: [
      'Java',
      'Spring Boot',
      'REST APIs',
      'SAP integrations',
      'Authentication',
      'Databases',
      'API security',
    ],
    disclaimer:
      'Placeholder company/dates — replace with official internship details.',
  },
  {
    id: 'education',
    kind: 'education',
    role: 'Integrated MCA',
    organization: '[UNIVERSITY / COLLEGE NAME]',
    location: '[City, Country]',
    period: '[Start Year – Graduation Year]',
    summary:
      'Integrated Master of Computer Applications with coursework spanning computer applications and machine learning foundations — the academic base for cloud, platform and MLOps career direction.',
    highlights: [
      'Completed Integrated MCA with exposure to software engineering and machine learning fundamentals.',
      'Applied ML concepts in portfolio work (scikit-learn baselines, preprocessing, experiment tracking).',
      'Self-directed Azure learning: AZ-900 completed; AZ-104 preparation in progress.',
    ],
    stack: ['Computer Applications', 'Machine Learning fundamentals', 'Software engineering'],
  },
]

export const experienceKindLabel: Record<ExperienceKind, string> = {
  internship: 'Internship',
  professional: 'Professional experience',
  education: 'Education',
}
