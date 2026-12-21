export type CertStatus = 'earned' | 'in-progress' | 'planned'

export interface Certification {
  id: string
  name: string
  issuer: string
  status: CertStatus
  credentialId?: string
  earnedOn?: string
  notes: string
}

export const certifications: Certification[] = [
  {
    id: 'az-900',
    name: 'AZ-900: Microsoft Azure Fundamentals',
    issuer: 'Microsoft',
    status: 'earned',
    credentialId: '[OPTIONAL CREDENTIAL ID]',
    earnedOn: '[MONTH YEAR]',
    notes:
      'Foundational cloud concepts, Azure services, security, privacy, compliance and pricing. Confirms cloud literacy for Azure-oriented roles.',
  },
  {
    id: 'az-104',
    name: 'AZ-104: Microsoft Azure Administrator',
    issuer: 'Microsoft',
    status: 'in-progress',
    notes:
      'In progress — preparing for the exam. Covers Azure identity, governance, compute, storage, networking and monitoring. Not claimed as certified until passed.',
  },
]

export const learningFocus = [
  {
    title: 'Azure administration depth',
    detail: 'AZ-104 labs: VNets, NSGs, VMs, storage, RBAC, Monitor.',
  },
  {
    title: 'Infrastructure as Code',
    detail: 'Bicep or Terraform for repeatable Azure environments.',
  },
  {
    title: 'Kubernetes fundamentals',
    detail: 'Workloads, services, config and basic cluster operations.',
  },
  {
    title: 'MLOps maturity',
    detail: 'Model registry, CI for training, and deployment patterns.',
  },
]

export const certStatusLabel: Record<CertStatus, string> = {
  earned: 'Earned',
  'in-progress': 'In progress',
  planned: 'Planned',
}
