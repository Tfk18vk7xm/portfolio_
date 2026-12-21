/**
 * Central profile / contact configuration.
 * Replace every [PLACEHOLDER] value before publishing.
 */
export const profile = {
  fullName: 'Lea Sony Jacob',
  shortName: 'Lea Sony Jacob',
  headline:
    'Aspiring Cloud, DevOps & MLOps Engineer',
  subheadline:
    'Integrated MCA graduate building reliable Azure-oriented platforms — CI/CD, observability, secure releases, and MLOps pipelines.',
  location: 'Open to opportunities in Dubai & the wider UAE',
  availability: 'Actively exploring junior / early-career Cloud, DevOps, SRE, Platform and MLOps roles',
  summary:
    'I build and document hands-on engineering systems that mirror how modern teams ship software: containerized services, automated pipelines, monitoring stacks, security scanning, and machine learning experiment workflows. My direction is Azure Cloud, DevOps, Site Reliability, Platform Engineering and MLOps — with AZ-900 completed and AZ-104 in progress.',
  about: [
    'I hold an Integrated MCA with a foundation in computer applications and machine learning. Professionally, I am oriented toward cloud automation, reliable infrastructure and machine learning operations rather than pure application development alone.',
    'My work spans Azure fundamentals and administration concepts, Linux-based tooling, Docker and Compose, GitHub Actions CI/CD, Prometheus/Grafana observability, and an ongoing MLOps churn pipeline with MLflow. I treat personal projects as engineering labs: clear problem statements, architecture decisions, security checks and honest completion status.',
    'I am targeting technology roles in Dubai and the UAE where I can contribute to cloud platforms, deployment reliability and MLOps workflows — growing from solid fundamentals into production ownership under mentorship.',
  ],
  contact: {
    email: '[YOUR.EMAIL@EXAMPLE.COM]',
    linkedin: 'https://linkedin.com/in/[YOUR-LINKEDIN]',
    github: 'https://github.com/[YOUR-GITHUB]',
    locationLabel: 'Dubai / UAE (relocation-ready)',
  },
  resumePath: '/resume/Lea-Sony-Jacob-Resume.pdf',
  resumeHtmlPath: '/resume/printable.html',
  education: {
    degree: 'Integrated MCA',
    field: 'Computer Applications (with Machine Learning coursework)',
    institution: '[UNIVERSITY / COLLEGE NAME]',
    period: '[START YEAR] – [GRADUATION YEAR]',
    notes: 'Replace institution and dates with your official academic details.',
  },
} as const

export type Profile = typeof profile
