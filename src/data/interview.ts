export interface InterviewQA {
  id: string
  project: string
  question: string
  answer: string
  tip?: string
}

export const interviewPrepIntro =
  'Practice answers grounded in your real projects. Prefer architecture and trade-offs over buzzwords. If you have not done a step yet, say so and describe the plan.'

export const interviewQuestions: InterviewQA[] = [
  {
    id: 'churn-1',
    project: 'MLOps Customer Churn Pipeline',
    question: 'Walk me through your churn pipeline end to end.',
    answer:
      'I start from the telco churn dataset, clean and validate fields, then preprocess with OneHotEncoder for categoricals and StandardScaler for numeric features. I split into train, validation and test sets, train a baseline Logistic Regression, evaluate on held-out data, and log parameters and metrics to MLflow so runs are comparable. Model registry, automated retraining and a FastAPI serving layer are planned next — I keep those clearly marked as not done yet.',
    tip: 'Draw the flow: raw → clean → preprocess → split → train → evaluate → MLflow.',
  },
  {
    id: 'churn-2',
    project: 'MLOps Customer Churn Pipeline',
    question: 'Why Logistic Regression as the baseline?',
    answer:
      'It is interpretable, fast to train and a strong baseline for binary classification. If a complex model cannot beat a well-preprocessed logistic baseline, the issue may be features or data quality rather than model family. It also makes debugging leakage and scaling issues easier.',
  },
  {
    id: 'churn-3',
    project: 'MLOps Customer Churn Pipeline',
    question: 'How does MLflow help you here?',
    answer:
      'MLflow records experiment runs — parameters, metrics and artifacts — so I can compare preprocessing or hyperparameter changes without relying on memory or ad-hoc notes. It is the foundation I will extend toward a model registry when I promote versions.',
  },
  {
    id: 'secure-1',
    project: 'SecureRelease CI',
    question: 'What does your secure CI pipeline check?',
    answer:
      'It runs automated tests first, then Bandit for Python SAST, pip-audit for vulnerable dependencies, builds a Docker image and scans that image with Trivy. The idea is layered shift-left controls: code behavior, code patterns, dependencies and the container filesystem.',
  },
  {
    id: 'secure-2',
    project: 'SecureRelease CI',
    question: 'How do you handle noisy vulnerability findings?',
    answer:
      'I separate failure policy by severity and context. CI should fail on clear high-impact issues in our code or base image when actionable, while documenting accepted risks. The goal is a trustworthy gate, not an ignored red pipeline. I am careful not to claim enterprise policy frameworks I have not implemented.',
  },
  {
    id: 'lab-1',
    project: 'DevOps Production Lab',
    question: 'Describe the architecture of your production lab.',
    answer:
      'Clients hit Nginx, which reverse-proxies to a Node.js/Express app backed by PostgreSQL. In parallel, exporters expose metrics to Prometheus; Grafana visualizes time series; Alertmanager handles alert routing. Everything runs via Docker Compose so the topology is reproducible on a laptop.',
  },
  {
    id: 'lab-2',
    project: 'DevOps Production Lab',
    question: 'What is the difference between Prometheus and Grafana in your stack?',
    answer:
      'Prometheus scrapes and stores metrics and evaluates alert rules. Grafana is the visualization and dashboard layer that queries Prometheus. Alertmanager receives alerts from Prometheus and manages notification routing and deduplication.',
  },
  {
    id: 'gha-1',
    project: 'GitHub Actions CI/CD',
    question: 'Explain your GitHub Actions CI/CD flow.',
    answer:
      'On push or pull request, Actions checks out the repo, runs Python tests, and on success builds a Docker image and pushes it to GitHub Container Registry. That gives a traceable artifact from commit to image without a paid registry.',
  },
  {
    id: 'gha-2',
    project: 'GitHub Actions CI/CD',
    question: 'Why publish to GHCR?',
    answer:
      'It keeps the demo fully in the GitHub ecosystem with free tiers suitable for portfolio work, while still practicing real registry authentication, tagging and image consumption patterns that transfer to ACR or other registries in Azure environments.',
  },
  {
    id: 'azure-1',
    project: 'General / Azure',
    question: 'You have AZ-900 and are preparing for AZ-104. What does that mean practically?',
    answer:
      'AZ-900 validates cloud and Azure fundamentals. AZ-104 goes deeper into administering Azure: identity and governance, compute, storage, networking and monitoring. I do not claim AZ-104 until I pass it. Meanwhile I study with hands-on labs so the certification maps to real console and CLI skills.',
  },
  {
    id: 'level-1',
    project: 'Career positioning',
    question: 'Are you a senior DevOps engineer?',
    answer:
      'No. I position myself as an early-career / aspiring Cloud, DevOps and MLOps engineer with an Integrated MCA, internship experience in Java/Spring APIs, hands-on DevOps and reliability exposure, and strong portfolio labs in CI/CD, observability, DevSecOps scanning and MLOps tracking. I am looking to grow under mentorship into production ownership.',
  },
]
