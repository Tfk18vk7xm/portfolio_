# Technical Interview Preparation (Project-Grounded)

Practice out loud. Prefer diagrams and trade-offs. If something is planned, say “not implemented yet.”

## MLOps Customer Churn Pipeline

**Q: Walk me through the pipeline.**  
Raw telco CSV → clean/validate → OneHotEncoder + StandardScaler → train/val/test split → Logistic Regression → evaluation → MLflow logging. Registry, retraining CI and FastAPI serving are planned.

**Q: Why Logistic Regression first?**  
Interpretable, fast baseline. If complex models cannot beat it, investigate features/data before model zoo hopping.

**Q: What does MLflow give you?**  
Comparable runs (params, metrics, artifacts) and a path toward a model registry later.

## SecureRelease CI

**Q: What security gates exist?**  
Tests → Bandit (SAST) → pip-audit (dependencies) → Docker build → Trivy (image). Layered shift-left controls.

**Q: How do you handle noisy CVEs?**  
Severity-based policy, actionable failures, documented accepts — avoid a permanently red ignored pipeline.

## DevOps Production Lab

**Q: Describe the topology.**  
Client → Nginx → Express → PostgreSQL; exporters → Prometheus → Grafana; Alertmanager for routing. All via Docker Compose.

**Q: Prometheus vs Grafana vs Alertmanager?**  
Scrape/store/rules vs dashboards vs notification routing/dedup.

## GitHub Actions CI/CD

**Q: What does the workflow do?**  
On push/PR: test Python → build image → push GHCR. Fail fast on tests before publish.

**Q: Why GHCR?**  
Free, GitHub-native artifact practice transferable to ACR/other registries.

## Positioning

**Q: Are you senior?**  
No. Early-career / aspiring Cloud–DevOps–MLOps engineer with Integrated MCA, internship API work, DevOps/reliability exposure and strong labs. Looking to grow into production ownership with mentorship.

**Q: AZ-104 status?**  
In progress. Not certified until passed. AZ-900 demonstrates fundamentals.

---

Interactive Q&A: website route **`/career`**. Source: `src/data/interview.ts`.
