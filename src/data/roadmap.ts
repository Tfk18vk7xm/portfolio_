export interface RoadmapItem {
  id: string
  horizon: 'now' | 'next' | 'later'
  capability: string
  why: string
  evidence: string
  relatedRoles: string[]
}

export const roadmapIntro =
  'Prioritized capabilities to become more competitive for junior/mid-early Cloud, DevOps, SRE, Platform, DevSecOps and MLOps roles in Dubai and the UAE — without claiming seniority you do not have.'

export const roadmap: RoadmapItem[] = [
  {
    id: 'az104',
    horizon: 'now',
    capability: 'Pass AZ-104 (Azure Administrator)',
    why: 'UAE cloud roles heavily list Azure administration: identity, networking, compute, storage and monitoring.',
    evidence: 'Exam + documented home lab (VNet, NSG, VM, Storage, Monitor).',
    relatedRoles: ['Azure Cloud Engineer', 'Cloud Infrastructure Engineer'],
  },
  {
    id: 'iac',
    horizon: 'now',
    capability: 'Infrastructure as Code (Bicep or Terraform) on Azure',
    why: 'Platform and cloud teams expect repeatable environments, not portal-only clicks.',
    evidence: 'Repo that provisions a small Azure stack and tears it down safely.',
    relatedRoles: ['Platform Engineer', 'Azure Cloud Engineer', 'DevOps Engineer'],
  },
  {
    id: 'k8s',
    horizon: 'next',
    capability: 'Kubernetes fundamentals + one deployed app',
    why: 'SRE/platform job descriptions in the region frequently assume container orchestration literacy.',
    evidence: 'Local kind/k3s or AKS free-tier style lab; Deployment, Service, ConfigMap, basic probes.',
    relatedRoles: ['Platform Engineer', 'Site Reliability Engineer', 'DevOps Engineer'],
  },
  {
    id: 'observability',
    horizon: 'next',
    capability: 'Deeper SLIs/SLOs and actionable alerting',
    why: 'SRE interviews test whether you alert on symptoms that matter, not raw noise.',
    evidence: 'Extend DevOps Production Lab with latency/error SLIs and runbook-style alert notes.',
    relatedRoles: ['Site Reliability Engineer', 'DevOps Engineer'],
  },
  {
    id: 'mlops-serve',
    horizon: 'next',
    capability: 'Complete planned MLOps serving + registry path',
    why: 'Differentiates you for MLOps/platform-adjacent roles vs pure CI/CD candidates.',
    evidence: 'MLflow registry promotion + FastAPI inference container with CI.',
    relatedRoles: ['MLOps Engineer', 'Platform Engineer'],
  },
  {
    id: 'devsecops',
    horizon: 'next',
    capability: 'Policy-as-code / signed images basics',
    why: 'DevSecOps postings increasingly mention supply-chain controls beyond scanners.',
    evidence: 'Extend SecureRelease with image signing or simple admission/policy notes.',
    relatedRoles: ['DevSecOps Engineer', 'DevOps Engineer'],
  },
  {
    id: 'azure-devops',
    horizon: 'later',
    capability: 'Azure DevOps Pipelines hands-on',
    why: 'Many UAE enterprises use Azure DevOps alongside or instead of GitHub Actions.',
    evidence: 'Mirror one existing GitHub Actions pipeline in Azure DevOps YAML.',
    relatedRoles: ['DevOps Engineer', 'Azure Cloud Engineer'],
  },
  {
    id: 'networking',
    horizon: 'later',
    capability: 'Stronger cloud networking (DNS, LB, Private Endpoints)',
    why: 'Cloud infrastructure interviews dig into connectivity and secure access patterns.',
    evidence: 'Documented lab with private access patterns and clear diagrams.',
    relatedRoles: ['Cloud Infrastructure Engineer', 'Azure Cloud Engineer'],
  },
]

export const horizonLabel = {
  now: 'Now (0–3 months)',
  next: 'Next (3–6 months)',
  later: 'Later (6–12 months)',
} as const
