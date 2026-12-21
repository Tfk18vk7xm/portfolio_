# Capability Roadmap — Become Competitive for UAE Cloud/DevOps Roles

Target roles (junior / early mid — not senior framing):

- DevOps Engineer
- Azure Cloud Engineer
- Cloud Infrastructure Engineer
- Platform Engineer
- Site Reliability Engineer
- MLOps Engineer
- DevSecOps Engineer

## Now (0–3 months)

| Capability | Why it matters in UAE hiring | Evidence to ship |
|---|---|---|
| Pass **AZ-104** | Azure admin depth appears constantly on JD lists | Exam + documented VNet/NSG/VM/Storage/Monitor lab |
| **IaC** (Bicep or Terraform) on Azure | Portal-only work is a red flag for platform teams | Repo that provisions & destroys a small stack |
| Finish **planned MLOps** items you already promised | Shows follow-through | Registry + FastAPI serve path on churn project |

## Next (3–6 months)

| Capability | Why | Evidence |
|---|---|---|
| Kubernetes fundamentals | Platform/SRE listings assume container orchestration literacy | kind/k3s or AKS lab: Deployment, Service, probes |
| SLI/SLO-minded alerting | Separates “installed Grafana” from reliability thinking | Extend DevOps Production Lab with symptom-based alerts |
| Supply-chain basics | DevSecOps beyond scanners | Image signing or documented policy notes on SecureRelease |

## Later (6–12 months)

| Capability | Why | Evidence |
|---|---|---|
| Azure DevOps Pipelines | Common in UAE enterprises | Mirror one GitHub Actions pipeline in ADO YAML |
| Deeper cloud networking | Infrastructure interviews dig here | Private endpoints / LB / DNS lab write-up |

## How to use this with the portfolio

1. Keep project pages’ **planned vs complete** badges honest.
2. After each roadmap item, link the new repo from `src/data/projects.ts`.
3. Update the Career page content if you change priorities (`src/data/roadmap.ts`).

The interactive version lives at **`/career`** on the website.
